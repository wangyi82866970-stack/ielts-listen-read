#!/usr/bin/env python3
"""Generate authentic multi-speaker UK/AU/US IELTS Listening MP3 clips + exact line & paraphrase timestamps."""
import asyncio
import json
import re
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "audio"
TIMINGS_OUT = ROOT / "data" / "audio-timings.js"
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"

CONCURRENCY = 6
BYTES_PER_SEC = 6000.0


def load_existing_timings() -> dict:
    if not TIMINGS_OUT.exists():
        return {"dialogues": {}, "paraphrases": {}}
    text = TIMINGS_OUT.read_text(encoding="utf-8")
    m = re.search(r"window\.IELTS_AUDIO_TIMINGS\s*=\s*(\{.*\})\s*;", text, re.S)
    if not m:
        return {"dialogues": {}, "paraphrases": {}}
    try:
        return json.loads(m.group(1))
    except Exception:
        return {"dialogues": {}, "paraphrases": {}}


def extract_jobs() -> tuple[list[dict], list[dict]]:
    script = """
    var window = {};
    load("data/listening-data.js");
    try { load("data/listening-expansion.js"); } catch(e) {}
    try { load("data/answer-window-data.js"); } catch(e) {}
    try { load("data/accuracy-pacing-data.js"); } catch(e) {}
    try { load("data/assoc-frameworks-data.js"); } catch(e) {}
    try { load("data/assoc-drills-data.js"); } catch(e) {}
    load("data/reading-data.js");
    try { load("data/reading-expansion.js"); } catch(e) {}
    load("data/gym-mock-data.js");
    try { load("data/gym-mock-expansion.js"); } catch(e) {}

    var jobs = [];
    var seen = {};
    function pushJob(audioId, lines) {
      if (!audioId || !lines || !lines.length || seen[audioId]) return;
      seen[audioId] = true;
      jobs.push({ audioId: audioId, lines: lines });
    }

    var lExp = window.IELTS_LISTENING_EXPANSION || {};
    (window.IELTS_LISTENING_TYPES || []).forEach(function(t) {
      if (t.lesson) pushJob(t.lesson.audioId, t.lesson.lines);
      if (t.practice) pushJob(t.practice.audioId, t.practice.lines);
      if (t.transfer && t.transfer.variants) {
        t.transfer.variants.forEach(function(v) { pushJob(v.audioId, v.lines); });
      }
      var ex = lExp[t.id];
      if (ex) {
        (ex.extraPracticeSets || []).forEach(function(s) { pushJob(s.audioId, s.lines); });
        (ex.extraVariants || []).forEach(function(v) { pushJob(v.audioId, v.lines); });
      }
    });

    var aw = window.IELTS_ANSWER_WINDOW_DATA || {};
    if (aw.L0_type) {
      var l0 = aw.L0_type;
      if (l0.lesson) pushJob(l0.lesson.audioId, l0.lesson.lines);
      (l0.practiceSets || []).forEach(function(s) { pushJob(s.audioId, s.lines); });
      if (l0.transfer && l0.transfer.variants) {
        l0.transfer.variants.forEach(function(v) { pushJob(v.audioId, v.lines); });
      }
    }
    (aw.buzzerLevels || []).forEach(function(b) { pushJob(b.audioId, b.lines); });
    (aw.bracketLevels || []).forEach(function(b) { pushJob(b.audioId, b.lines); });

    var ap = window.IELTS_ACCURACY_PACING_DATA || {};
    var lp = ap.listeningPrecision || {};
    (lp.numbersSpelling || []).concat(lp.academicSpelling || [], lp.pluralRescue || []).forEach(function(item) {
      pushJob(item.audioId, item.lines);
    });

    var gm = window.IELTS_GYM_MOCK_DATA || {};
    var gmExp = window.IELTS_GYM_MOCK_EXPANSION || {};
    (gm.distractorClips || []).concat(gmExp.extraDistractorClips || []).forEach(function(c) {
      pushJob(c.audioId, c.lines);
    });
    if (gm.listeningMock) pushJob(gm.listeningMock.audioId, gm.listeningMock.lines);
    (gmExp.extraListeningMocks || []).forEach(function(m) { pushJob(m.audioId, m.lines); });

    var ad = window.IELTS_ASSOC_DRILLS || {};
    (ad.earDrills || []).forEach(function(item) { pushJob(item.audioId, item.lines); });

    var af = window.IELTS_ASSOC_FRAMEWORKS || {};
    var hubClips = (af.hubs || []).map(function(h) {
      return { id: h.id, original: h.audioText || h.hubWord, paraphrase: "" };
    });

    var paraAll = (gm.paraphraseBank || []).concat(gmExp.extraParaphraseBank || []);
    print(JSON.stringify({ jobs: jobs, paraphrases: paraAll, hubClips: hubClips }));
    """
    res = subprocess.run([JSC, "-e", script], cwd=str(ROOT), capture_output=True, text=True, check=True)
    data = json.loads(res.stdout)
    return data["jobs"], data["paraphrases"], data.get("hubClips", [])


def mp3_duration_from_bytes(nbytes: int) -> float:
    return round(nbytes / BYTES_PER_SEC, 3)


async def synth_chunk(text: str, voice: str, rate: str = "-3%") -> bytes:
    comm = edge_tts.Communicate(text=text, voice=voice or "en-GB-SoniaNeural", rate=rate)
    chunks = bytearray()
    async for msg in comm.stream():
        if msg["type"] == "audio":
            chunks.extend(msg["data"])
    return bytes(chunks)


async def build_dialogue_job(sem: asyncio.Semaphore, job: dict) -> tuple[str, int, dict]:
    audio_id = job["audioId"]
    out_path = AUDIO_DIR / f"{audio_id}.mp3"
    async with sem:
        combined = bytearray()
        line_timings = {}
        offset = 0
        for line in job["lines"]:
            text = (line.get("text") or "").strip()
            voice = line.get("voice") or "en-GB-SoniaNeural"
            lid = line.get("id") or ""
            if not text:
                continue
            part = b""
            for attempt in range(3):
                try:
                    part = await synth_chunk(text, voice)
                    break
                except Exception as exc:
                    if attempt == 2:
                        raise RuntimeError(f"Failed {audio_id}/{lid}: {exc}") from exc
                    await asyncio.sleep(1.0)
            start_s = mp3_duration_from_bytes(offset)
            combined.extend(part)
            offset += len(part)
            end_s = mp3_duration_from_bytes(offset)
            if lid:
                line_timings[lid] = [start_s, end_s]
        out_path.write_bytes(bytes(combined))
        return audio_id, len(combined), {"duration": mp3_duration_from_bytes(offset), "lines": line_timings}


async def build_paraphrase_atlas(sem: asyncio.Semaphore, batch_idx: int, items: list[dict], prefix: str = "para_batch") -> tuple[str, int, dict]:
    atlas_id = f"{prefix}_{batch_idx:02d}"
    out_path = AUDIO_DIR / f"{atlas_id}.mp3"
    async with sem:
        combined = bytearray()
        timings = {}
        offset = 0
        for it in items:
            pid = it["id"]
            text = f"{it['original']}. {it['paraphrase']}." if it.get("paraphrase") else str(it["original"])
            part = b""
            for attempt in range(3):
                try:
                    part = await synth_chunk(text, "en-GB-SoniaNeural", rate="-5%")
                    break
                except Exception as exc:
                    if attempt == 2:
                        raise RuntimeError(f"Failed paraphrase {pid}: {exc}") from exc
                    await asyncio.sleep(1.0)
            start_s = mp3_duration_from_bytes(offset)
            combined.extend(part)
            offset += len(part)
            end_s = mp3_duration_from_bytes(offset)
            timings[pid] = {"audioId": atlas_id, "start": start_s, "end": end_s}
        out_path.write_bytes(bytes(combined))
        return atlas_id, len(combined), timings


async def main() -> None:
    force = "--force" in sys.argv
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs, paraphrases, hub_clips = extract_jobs()
    existing = {"dialogues": {}, "paraphrases": {}} if force else load_existing_timings()
    dialogue_timings = dict(existing.get("dialogues", {}))
    para_timings = dict(existing.get("paraphrases", {}))

    missing_jobs = [
        j for j in jobs
        if force or j["audioId"] not in dialogue_timings or not (AUDIO_DIR / f"{j['audioId']}.mp3").exists()
    ]
    print(f"Total listening tracks: {len(jobs)} | Reusing cached: {len(jobs) - len(missing_jobs)} | Synthesizing new: {len(missing_jobs)}")

    sem = asyncio.Semaphore(CONCURRENCY)
    new_bytes = 0

    if missing_jobs:
        d_tasks = [build_dialogue_job(sem, j) for j in missing_jobs]
        done = 0
        for coro in asyncio.as_completed(d_tasks):
            aid, size, meta = await coro
            done += 1
            new_bytes += size
            dialogue_timings[aid] = meta
            if done % 10 == 0 or done == len(missing_jobs):
                print(f"  [Listening {done:02d}/{len(missing_jobs):02d}] {aid}.mp3 ({size / 1024:.1f} KB)")

    batch_size = 15
    p_batches = [paraphrases[i:i + batch_size] for i in range(0, len(paraphrases), batch_size)]
    missing_batches = [
        (idx + 1, batch)
        for idx, batch in enumerate(p_batches)
        if force or not (AUDIO_DIR / f"para_batch_{idx + 1:02d}.mp3").exists() or any(it["id"] not in para_timings for it in batch)
    ]
    if missing_batches:
        p_tasks = [build_paraphrase_atlas(sem, idx, batch) for idx, batch in missing_batches]
        for coro in asyncio.as_completed(p_tasks):
            atlas_id, size, tmap = await coro
            new_bytes += size
            para_timings.update(tmap)
            print(f"  [Paraphrase] {atlas_id}.mp3 ({size / 1024:.1f} KB)")

    if hub_clips:
        h_batches = [hub_clips[i:i + 12] for i in range(0, len(hub_clips), 12)]
        missing_h = [
            (idx + 1, batch)
            for idx, batch in enumerate(h_batches)
            if force or not (AUDIO_DIR / f"assoc_hub_batch_{idx + 1:02d}.mp3").exists() or any(it["id"] not in para_timings for it in batch)
        ]
        if missing_h:
            h_tasks = [build_paraphrase_atlas(sem, idx, batch, prefix="assoc_hub_batch") for idx, batch in missing_h]
            for coro in asyncio.as_completed(h_tasks):
                atlas_id, size, tmap = await coro
                new_bytes += size
                para_timings.update(tmap)
                print(f"  [Assoc Hubs] {atlas_id}.mp3 ({size / 1024:.1f} KB)")

    payload = {"dialogues": dialogue_timings, "paraphrases": para_timings}
    TIMINGS_OUT.write_text(
        "/* Auto-generated exact MP3 segment timestamps for per-line & paraphrase playback */\n"
        f"window.IELTS_AUDIO_TIMINGS = {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))};\n",
        encoding="utf-8",
    )
    print(f"Done! Wrote {TIMINGS_OUT.name} ({len(dialogue_timings)} dialogues + {len(para_timings)} paraphrases), new audio: {new_bytes / (1024 * 1024):.2f} MB.")


if __name__ == "__main__":
    asyncio.run(main())
