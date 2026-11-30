#!/usr/bin/env python3
"""Usage: render_demo.py STORYBOARD.json OUT.mp4 — voice, record in one take, then mix narration and captions."""
import json, subprocess, sys, time
from pathlib import Path

def run(*cmd, stdin=None):
    return subprocess.run([str(part) for part in cmd], input=stdin, text=True, capture_output=True, check=True).stdout

def seconds(path):
    return float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path))

def srt_time(at):
    ms = round(at * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"

board, out = json.loads(Path(sys.argv[1]).read_text()), Path(sys.argv[2]).resolve()
work = out.with_name(out.stem + "-work"); work.mkdir(exist_ok=True)
scenes, voice = board["scenes"], ["-v", board["voice"]] if board.get("voice") else []
for index, scene in enumerate(scenes):
    scene["audio"] = work / f"{index:02}.aiff"
    run("say", *voice, "-o", scene["audio"], scene["narration"])
    scene["length"] = seconds(scene["audio"])
run("agent-browser", "open", board["url"])
if board.get("setup"):
    run("agent-browser", "batch", "--bail", stdin=json.dumps(board["setup"]))
run("agent-browser", "record", "start", work / "take.mp4", "--cursor", "--contact-sheet")
began = time.monotonic()
for scene in scenes:
    scene["start"] = time.monotonic() - began
    run("agent-browser", "batch", "--bail", stdin=json.dumps(scene["actions"]))
    time.sleep(max(0, scene["start"] + scene["length"] + board.get("gap", 0.8) - (time.monotonic() - began)))
run("agent-browser", "record", "stop")
(work / "captions.srt").write_text("\n".join(
    f"{n}\n{srt_time(s['start'])} --> {srt_time(s['start'] + s['length'])}\n{s['narration']}\n" for n, s in enumerate(scenes, 1)))
delays = "".join(f"[{n}:a]adelay={round(s['start'] * 1000)}:all=1[a{n}];" for n, s in enumerate(scenes, 1))
mix = "".join(f"[a{n}]" for n in range(1, len(scenes) + 1)) + f"amix=inputs={len(scenes)}:normalize=0[a]"
captions = "[0:v]subtitles=captions.srt:force_style='FontSize=14,MarginV=20'[v]"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "take.mp4", *[arg for s in scenes for arg in ("-i", s["audio"])],
    "-filter_complex", delays + mix + ";" + captions, "-map", "[v]", "-map", "[a]",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", out], cwd=work, check=True)
print(out, *(f"{s['start']:6.1f}s  {s['name']}" for s in scenes), sep="\n")
