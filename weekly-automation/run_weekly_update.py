#!/usr/bin/env python3
"""
Weekly Automated Content Publisher & Audio Synthesizer for IELTS Decode (雅思听读破题工坊).
Runs both locally (for initial Week 1 launch or manual upgrades) and inside GitHub Actions
every Monday at 00:00 UTC (08:00 Beijing Time CST).

What it does automatically every week:
1. Reads weekly-automation/state.json and all queue_part*.json curated IELTS expansion packs.
2. Publishes the next unpublished week (or creates a curated spotlight/review drop once all 16 packs are live).
3. Writes data/weekly-drops.js, cleanly merging all published weekly expansions into:
   - IELTS_ANSWER_WINDOW_DATA.buzzerLevels (+1 real-audio Buzzer level/week)
   - IELTS_GYM_MOCK_EXPANSION.extraDistractorClips (+1 real-audio Distractor clip/week)
   - IELTS_GYM_MOCK_EXPANSION.extraTrapBlitzCards (+2 Trap Blitz cards/week)
   - IELTS_GYM_MOCK_EXPANSION.extraTfngArena (+2 T/F/NG judgment drills/week)
   - IELTS_GYM_MOCK_EXPANSION.extraParaphraseBank (+5 Paraphrase pairs/week = +1 full Match-5 Arcade level/week!)
   - IELTS_ACCURACY_PACING_DATA.readingScanner (+1 20s Reading Scanner passage/week)
   - IELTS_EXAMINER_PLAYBOOK.preflightPredictors (+1 Pre-Flight Predictor/week)
   - IELTS_EXAMINER_PLAYBOOK.beTheExaminer (+1 Be-the-Examiner challenge/week)
   And exposes window.IELTS_WEEKLY_DROPS for live UI version badges, release banner, and history modal.
4. Synthesizes real multi-accent UK/AU/US neural MP3 audio via edge-tts for every new listening
   clip and weekly paraphrase batch (skipping already-existing MP3 files), and merges exact
   per-line & paraphrase timestamps directly into data/audio-timings.js (100% pure Python, no jsc needed!).
5. Bumps ?v= cache-busting query strings and fallback version/timestamp labels inside index.html.
6. Persists updated weekly-automation/state.json so the next Monday automatically advances to Week N+1.
"""
import argparse
import asyncio
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import edge_tts

SCRIPT_DIR = Path(__file__).resolve().parent
CST = timezone(timedelta(hours=8))
BYTES_PER_SEC = 6000.0
CONCURRENCY = 5


def mp3_duration_from_bytes(nbytes: int) -> float:
    return round(nbytes / BYTES_PER_SEC, 3)


def load_all_queue_packs() -> list[dict]:
    packs: list[dict] = []
    for p in sorted(SCRIPT_DIR.glob("queue_part*.json")):
        packs.extend(json.loads(p.read_text(encoding="utf-8")))
    packs.sort(key=lambda x: x["week"])
    return packs


def load_existing_timings(timings_path: Path) -> dict:
    if not timings_path.exists():
        return {"dialogues": {}, "paraphrases": {}}
    text = timings_path.read_text(encoding="utf-8")
    m = re.search(r"window\.IELTS_AUDIO_TIMINGS\s*=\s*(\{.*\})\s*;", text, re.S)
    if not m:
        return {"dialogues": {}, "paraphrases": {}}
    try:
        return json.loads(m.group(1))
    except Exception:
        return {"dialogues": {}, "paraphrases": {}}


def save_timings(timings_path: Path, payload: dict) -> None:
    timings_path.write_text(
        "/* Auto-generated exact MP3 segment timestamps for per-line & paraphrase playback */\n"
        f"window.IELTS_AUDIO_TIMINGS = {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))};\n",
        encoding="utf-8",
    )


async def synth_chunk(text: str, voice: str, rate: str = "-3%") -> bytes:
    comm = edge_tts.Communicate(text=text, voice=voice or "en-GB-SoniaNeural", rate=rate)
    chunks = bytearray()
    async for msg in comm.stream():
        if msg["type"] == "audio":
            chunks.extend(msg["data"])
    return bytes(chunks)


async def build_dialogue_job(sem: asyncio.Semaphore, audio_dir: Path, audio_id: str, lines: list[dict]) -> tuple[str, int, dict]:
    out_path = audio_dir / f"{audio_id}.mp3"
    async with sem:
        combined = bytearray()
        line_timings = {}
        offset = 0
        for line in lines:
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
                        raise RuntimeError(f"TTS failed for {audio_id}/{lid}: {exc}") from exc
                    await asyncio.sleep(1.0 * (attempt + 1))
            start_s = mp3_duration_from_bytes(offset)
            combined.extend(part)
            offset += len(part)
            end_s = mp3_duration_from_bytes(offset)
            if lid:
                line_timings[lid] = [start_s, end_s]
        out_path.write_bytes(bytes(combined))
        return audio_id, len(combined), {"duration": mp3_duration_from_bytes(offset), "lines": line_timings}


async def build_paraphrase_pack_audio(sem: asyncio.Semaphore, audio_dir: Path, week_num: int, pairs: list[dict]) -> tuple[str, int, dict]:
    atlas_id = f"para_weekly_w{week_num:02d}"
    out_path = audio_dir / f"{atlas_id}.mp3"
    async with sem:
        combined = bytearray()
        timings = {}
        offset = 0
        for it in pairs:
            pid = it["id"]
            text = f"{it['original']}. {it['paraphrase']}."
            part = b""
            for attempt in range(3):
                try:
                    part = await synth_chunk(text, "en-GB-SoniaNeural", rate="-5%")
                    break
                except Exception as exc:
                    if attempt == 2:
                        raise RuntimeError(f"Paraphrase TTS failed for {pid}: {exc}") from exc
                    await asyncio.sleep(1.0 * (attempt + 1))
            start_s = mp3_duration_from_bytes(offset)
            combined.extend(part)
            offset += len(part)
            end_s = mp3_duration_from_bytes(offset)
            timings[pid] = {"audioId": atlas_id, "start": start_s, "end": end_s}
        out_path.write_bytes(bytes(combined))
        return atlas_id, len(combined), timings


def compute_next_version(state: dict) -> tuple[str, int]:
    cur_ver = str(state.get("version") or "v2.4.0").strip()
    m = re.match(r"^v?(\d+)\.(\d+)\.(\d+)$", cur_ver)
    if m:
        major, minor, patch = int(m.group(1)), int(m.group(2)), int(m.group(3))
        next_patch = patch + 1
        return f"v{major}.{minor}.{next_patch}", next_patch
    next_patch = int(state.get("patchNumber", 0)) + 1
    return f"v2.4.{next_patch}", next_patch


def write_weekly_drops_js(
    out_path: Path,
    version: str,
    published_packs: list[dict],
    total_queue_weeks: int,
    history: list[dict],
    updated_at: str,
    schedule_note: str,
) -> None:
    payload = {
        "version": version,
        "updatedAt": updated_at,
        "scheduleNote": schedule_note,
        "totalPublishedWeeks": len(published_packs),
        "totalQueueWeeks": total_queue_weeks,
        "history": history,
        "packs": published_packs,
    }
    js = (
        "/* Auto-generated by weekly-automation/run_weekly_update.py — Weekly IELTS Decode Content Expansion */\n"
        "(function () {\n"
        "  'use strict';\n"
        f"  const WEEKLY = {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))};\n"
        "  window.IELTS_WEEKLY_DROPS = WEEKLY;\n"
        "\n"
        "  function pushUnique(arr, items) {\n"
        "    if (!Array.isArray(arr) || !Array.isArray(items)) return;\n"
        "    const seen = new Set(arr.map(x => x && x.id).filter(Boolean));\n"
        "    items.forEach(item => {\n"
        "      if (!item || !item.id || seen.has(item.id)) return;\n"
        "      seen.add(item.id);\n"
        "      arr.push(item);\n"
        "    });\n"
        "  }\n"
        "\n"
        "  const aw = window.IELTS_ANSWER_WINDOW_DATA;\n"
        "  const gmExp = window.IELTS_GYM_MOCK_EXPANSION;\n"
        "  const ap = window.IELTS_ACCURACY_PACING_DATA;\n"
        "  const ep = window.IELTS_EXAMINER_PLAYBOOK;\n"
        "\n"
        "  (WEEKLY.packs || []).forEach(pack => {\n"
        "    if (aw && Array.isArray(aw.buzzerLevels) && pack.buzzerLevel) {\n"
        "      pushUnique(aw.buzzerLevels, [pack.buzzerLevel]);\n"
        "    }\n"
        "    if (gmExp) {\n"
        "      if (pack.distractorClip) pushUnique(gmExp.extraDistractorClips, [pack.distractorClip]);\n"
        "      if (pack.trapBlitzCards) pushUnique(gmExp.extraTrapBlitzCards, pack.trapBlitzCards);\n"
        "      if (pack.tfngItems) pushUnique(gmExp.extraTfngArena, pack.tfngItems);\n"
        "      if (pack.paraphrasePairs) pushUnique(gmExp.extraParaphraseBank, pack.paraphrasePairs);\n"
        "    }\n"
        "    if (ap && Array.isArray(ap.readingScanner) && pack.readingScanner) {\n"
        "      pushUnique(ap.readingScanner, [pack.readingScanner]);\n"
        "    }\n"
        "    if (ep) {\n"
        "      if (pack.preflightPredictor) pushUnique(ep.preflightPredictors, [pack.preflightPredictor]);\n"
        "      if (pack.beTheExaminer) pushUnique(ep.beTheExaminer, [pack.beTheExaminer]);\n"
        "    }\n"
        "  });\n"
        "})();\n"
    )
    out_path.write_text(js, encoding="utf-8")


async def run_update(target_dir: Path, bump_version: bool, dry_run_audio: bool = False) -> dict:
    state_path = SCRIPT_DIR / "state.json"
    state = json.loads(state_path.read_text(encoding="utf-8"))
    all_packs = load_all_queue_packs()
    if not all_packs:
        raise RuntimeError("No queue_part*.json files found in weekly-automation/")

    published_nums = set(state.get("publishedWeeks", []))
    next_pack = next((p for p in all_packs if p["week"] not in published_nums), None)
    now_dt = datetime.now(CST)
    now_cst_date = now_dt.strftime("%Y-%m-%d")
    now_cst_ts = now_dt.strftime("%Y-%m-%d %H:%M")

    if next_pack:
        published_nums.add(next_pack["week"])
        state["publishedWeeks"] = sorted(published_nums)
        if bump_version:
            new_ver, new_patch = compute_next_version(state)
            state["version"] = new_ver
            state["patchNumber"] = new_patch
        state["lastUpdated"] = now_cst_ts
        entry = {
            "week": next_pack["week"],
            "theme": next_pack["theme"],
            "summary": next_pack["summary"],
            "date": now_cst_date,
            "updatedAt": now_cst_ts,
            "version": state["version"],
            "stats": {
                "buzzer": 1 if next_pack.get("buzzerLevel") else 0,
                "distractor": 1 if next_pack.get("distractorClip") else 0,
                "blitz": len(next_pack.get("trapBlitzCards", [])),
                "tfng": len(next_pack.get("tfngItems", [])),
                "paraphrases": len(next_pack.get("paraphrasePairs", [])),
                "scanner": 1 if next_pack.get("readingScanner") else 0,
                "examiner": (1 if next_pack.get("preflightPredictor") else 0) + (1 if next_pack.get("beTheExaminer") else 0),
            },
        }
        state.setdefault("history", []).insert(0, entry)
        print(f"Publishing Week {next_pack['week']}: {next_pack['theme']} ({state['version']} @ {now_cst_ts})")
    else:
        # All 16 queued packs already published: publish a rotating curated review spotlight cleanly
        if bump_version:
            new_ver, new_patch = compute_next_version(state)
            state["version"] = new_ver
            state["patchNumber"] = new_patch
        state["lastUpdated"] = now_cst_ts
        rot_idx = int(state.get("patchNumber", 0)) % len(all_packs)
        spot = all_packs[rot_idx]
        state.setdefault("history", []).insert(0, {
            "week": len(state.get("history", [])) + 1,
            "theme": f"精选复盘周特辑 · {spot['theme']}",
            "summary": f"全部 {len(all_packs)} 期扩展专题已全量开放！本周为你置顶推荐「{spot['theme']}」专题做二刷冲刺与错题清零。",
            "date": now_cst_date,
            "updatedAt": now_cst_ts,
            "version": state["version"],
            "stats": {"buzzer": 0, "distractor": 0, "blitz": 0, "tfng": 0, "paraphrases": 0, "scanner": 0, "examiner": 0},
        })
        print(f"All {len(all_packs)} packs live; published spotlight ({state['version']} @ {now_cst_ts})")

    published_packs = [p for p in all_packs if p["week"] in set(state["publishedWeeks"])]
    schedule_note = state.get("scheduleNote") or "每周一早 08:00 (北京时间) 云端自动上新拓展"

    # 1. Write data/weekly-drops.js
    write_weekly_drops_js(
        target_dir / "data" / "weekly-drops.js",
        state["version"],
        published_packs,
        len(all_packs),
        state["history"][:16],
        state["lastUpdated"],
        schedule_note,
    )

    # 2. Synthesize real neural MP3s for any missing weekly clips & update data/audio-timings.js
    audio_dir = target_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    timings_path = target_dir / "data" / "audio-timings.js"
    timings = load_existing_timings(timings_path)
    dialogue_timings = dict(timings.get("dialogues", {}))
    para_timings = dict(timings.get("paraphrases", {}))

    if not dry_run_audio:
        sem = asyncio.Semaphore(CONCURRENCY)
        dialogue_jobs = []
        para_jobs = []

        for pack in published_packs:
            wk = pack["week"]
            for clip_key in ("buzzerLevel", "distractorClip"):
                clip = pack.get(clip_key)
                if not clip:
                    continue
                aid = clip.get("audioId")
                lines = clip.get("lines") or []
                if aid and lines:
                    if aid not in dialogue_timings or not (audio_dir / f"{aid}.mp3").exists():
                        dialogue_jobs.append((aid, lines))

            pairs = pack.get("paraphrasePairs") or []
            atlas_id = f"para_weekly_w{wk:02d}"
            if pairs and (
                not (audio_dir / f"{atlas_id}.mp3").exists()
                or any(it["id"] not in para_timings for it in pairs)
            ):
                para_jobs.append((wk, pairs))

        new_bytes = 0
        if dialogue_jobs:
            d_tasks = [build_dialogue_job(sem, audio_dir, aid, lines) for aid, lines in dialogue_jobs]
            for coro in asyncio.as_completed(d_tasks):
                aid, sz, meta = await coro
                dialogue_timings[aid] = meta
                new_bytes += sz
                print(f"  [Weekly Dialogue MP3] {aid}.mp3 ({sz / 1024:.1f} KB)")

        if para_jobs:
            p_tasks = [build_paraphrase_pack_audio(sem, audio_dir, wk, pairs) for wk, pairs in para_jobs]
            for coro in asyncio.as_completed(p_tasks):
                atlas_id, sz, tmap = await coro
                para_timings.update(tmap)
                new_bytes += sz
                print(f"  [Weekly Paraphrase MP3] {atlas_id}.mp3 ({sz / 1024:.1f} KB)")

        save_timings(timings_path, {"dialogues": dialogue_timings, "paraphrases": para_timings})
        print(f"Audio timings synced: {len(dialogue_timings)} dialogues + {len(para_timings)} paraphrases (new audio: {new_bytes / 1024:.1f} KB)")

    # 3. Bump ?v= cache-busting query strings and static fallback version/timestamp inside index.html
    index_path = target_dir / "index.html"
    if index_path.exists():
        ver_str = str(state["version"])
        ver_tag = ver_str.lstrip("v")
        upd_str = str(state["lastUpdated"])
        latest = (state.get("history") or [{}])[0]
        wk_label = f"第 {latest.get('week', 1)} 期 · {latest.get('theme', '')}"
        raw_html = index_path.read_text(encoding="utf-8")
        updated_html = re.sub(r'(\.(?:css|js))\?v=[^"]+', rf'\1?v={ver_tag}', raw_html)
        updated_html = re.sub(r'(id="hdr-site-version">)[^<]+(</span>)', rf'\g<1>{ver_str}\2', updated_html)
        updated_html = re.sub(r'(id="ftr-site-version">)[^<]+(</strong>)', rf'\g<1>{ver_str}\2', updated_html)
        updated_html = re.sub(r'(id="ftr-site-updated">)[^<]+(</span>)', rf'\g<1>最近更新：{upd_str} (北京时间)\2', updated_html)
        updated_html = re.sub(r'(id="ftr-site-week">)[^<]+(</span>)', rf'\g<1>{wk_label}\2', updated_html)
        if updated_html != raw_html:
            index_path.write_text(updated_html, encoding="utf-8")
            print(f"Bumped index.html assets & version display to {ver_str} ({upd_str})")

    state_path.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return state


def main() -> None:
    parser = argparse.ArgumentParser(description="IELTS Decode Weekly Automated Expansion Publisher")
    parser.add_argument("--target-dir", default=str(SCRIPT_DIR.parent), help="Site root directory")
    parser.add_argument("--bump-version", action="store_true", help="Increment patch version (used by weekly cron)")
    parser.add_argument("--skip-audio", action="store_true", help="Skip edge-tts synthesis (for fast dry-run)")
    args = parser.parse_args()
    asyncio.run(run_update(Path(args.target_dir).resolve(), args.bump_version, args.skip_audio))


if __name__ == "__main__":
    main()
