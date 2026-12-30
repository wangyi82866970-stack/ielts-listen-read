#!/usr/bin/env python3
"""Generate authentic multi-speaker UK/AU/US IELTS Listening MP3 clips using edge-tts."""
import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "audio"
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"

CONCURRENCY = 5


def extract_audio_jobs() -> list[dict]:
    script = """
    var window = {};
    load("data/listening-data.js");
    load("data/reading-data.js");
    load("data/gym-mock-data.js");
    var jobs = [];
    (window.IELTS_LISTENING_TYPES || []).forEach(function(t) {
      if (t.lesson && t.lesson.audioId && t.lesson.lines) {
        jobs.push({ audioId: t.lesson.audioId, lines: t.lesson.lines });
      }
      if (t.practice && t.practice.audioId && t.practice.lines) {
        jobs.push({ audioId: t.practice.audioId, lines: t.practice.lines });
      }
      if (t.transfer && t.transfer.variants) {
        t.transfer.variants.forEach(function(v) {
          if (v.audioId && v.lines) {
            jobs.push({ audioId: v.audioId, lines: v.lines });
          }
        });
      }
    });
    var gm = window.IELTS_GYM_MOCK_DATA || {};
    (gm.distractorClips || []).forEach(function(c) {
      if (c.audioId && c.lines) {
        jobs.push({ audioId: c.audioId, lines: c.lines });
      }
    });
    if (gm.listeningMock && gm.listeningMock.audioId && gm.listeningMock.lines) {
      jobs.push({ audioId: gm.listeningMock.audioId, lines: gm.listeningMock.lines });
    }
    print(JSON.stringify(jobs));
    """
    res = subprocess.run([JSC, "-e", script], cwd=str(ROOT), capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


async def synth_line_bytes(text: str, voice: str) -> bytes:
    comm = edge_tts.Communicate(text=text, voice=voice or "en-GB-SoniaNeural", rate="-3%")
    chunks = bytearray()
    async for msg in comm.stream():
        if msg["type"] == "audio":
            chunks.extend(msg["data"])
    return bytes(chunks)


async def build_job(sem: asyncio.Semaphore, job: dict) -> tuple[str, int]:
    audio_id = job["audioId"]
    out_path = AUDIO_DIR / f"{audio_id}.mp3"
    async with sem:
        combined = bytearray()
        for line in job["lines"]:
            text = (line.get("text") or "").strip()
            voice = line.get("voice") or "en-GB-SoniaNeural"
            if not text:
                continue
            for attempt in range(3):
                try:
                    part = await synth_line_bytes(text, voice)
                    combined.extend(part)
                    break
                except Exception as exc:
                    if attempt == 2:
                        raise RuntimeError(f"Failed synthesizing {audio_id}: {exc}") from exc
                    await asyncio.sleep(1.0)
        out_path.write_bytes(bytes(combined))
        return audio_id, len(combined)


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = extract_audio_jobs()
    print(f"Found {len(jobs)} audio clips to synthesize...")
    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = [build_job(sem, j) for j in jobs]
    done = 0
    total_bytes = 0
    for coro in asyncio.as_completed(tasks):
        aid, size = await coro
        done += 1
        total_bytes += size
        print(f"  [{done:02d}/{len(jobs):02d}] {aid}.mp3 ({size / 1024:.1f} KB)")
    print(f"Done! Generated {done} MP3 files, total {total_bytes / (1024 * 1024):.2f} MB.")


if __name__ == "__main__":
    asyncio.run(main())
