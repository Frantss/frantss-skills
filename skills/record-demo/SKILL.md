---
name: record-demo
description: "Record a narrated, non-technical video that shows the user flows a branch changes. Use when the user asks for a demo, walkthrough, or showcase video of a branch, PR, or change."
compatibility: "macOS `say`, Python 3, agent-browser, and ffmpeg built with libass (Homebrew `ffmpeg-full`)."
---

# Record a demo of a branch

## Choose the flows

- Find the merge-base with the default branch; read the diff, commits, and PR description.
- Invoke `break-down` for the behavior that changed between the merge-base and HEAD, for a non-technical reviewer, with the journeys view.
- Keep journeys with outcomes a user sees. Per journey, show the main path, then visible edge cases: empty, invalid input, error, permission. Account for every changed visible outcome: shown, or skipped with a reason.
- Present the flows in viewing order with one line on why each matters; record after the user confirms.

## Rehearse

- Start the app (the `run` skill when available) with data that makes each flow meaningful. Ask for credentials or seed steps the project does not reveal.
- Rehearse each flow with agent-browser. Use stable locators (CSS, `find role|label|text`); snapshot `@refs` change between runs. Prefer `type` over `fill` when the typing is part of the story.

## Write the storyboard

- Write `storyboard.json` in a scratch directory outside the repo unless the user names a location: `{"url", "voice"?, "gap"?, "setup"?, "scenes": [{"name", "narration", "actions"}]}`. `setup` and `actions` are agent-browser batch arrays, e.g. `[["click", "#save"], ["wait", "1000"]]`; `setup` runs before recording (sign-in, navigation).
- Narrate as a product guide talking to a reviewer: what the user does, what they see, why it helps. Plain words, one to three sentences per scene; name screens and buttons by their visible labels and leave code, component, and API names out.
- Open with a scene stating what changed and for whom; close with a short recap. End each scene's actions on a `wait` that holds the outcome on screen.

## Render

- Run `python3 <this skill's directory>/scripts/render_demo.py <storyboard.json> <out.mp4>`. It voices each scene with `say`, records one take, holds each scene for its narration, and mixes voice and burned-in captions at the recorded timestamps. When a step fails, fix the storyboard and rerun the whole render.

## Check and report

- Done when the contact sheet (`<out>-work/take.contact-sheet.png`) and a frame grabbed mid-scene (`ffmpeg -ss <seconds>`) show each scene's narrated outcome.
- Report the video path, each flow with its start time, skipped outcomes with reasons, and the data or environment the demo assumes.
