#!/usr/bin/env python3
"""Make road-ladder.js (the Guitar Road's steps) from the Guitar Skills Ladder.

The ladder lives in Dave's workspace: curriculum/guitar-ladder-source/ladder.py. Its own check.py proves every step's
"needs" come earlier, so the road (which goes through the steps in order) can never open a step before what it relies on.

Only what a student sees is copied: each step's id, title, stage and "I can ..." line, and each stage's name and goal.
The teaching notes stay in the workspace (this repo is public).

    python3 tools/build-road.py [path/to/guitar-ladder-source]

Run it again whenever the ladder changes ("update the road from the ladder"). The checks for each step (which game, which
picture quiz) are in fma-road.js, keyed by step id: a new step with no check gets a "Show your teacher" step until one
is added.
"""
import json, sys, importlib.util, pathlib

HERE = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else
                   pathlib.Path.home() / "Documents/Dave Workspace/curriculum/guitar-ladder-source")

spec = importlib.util.spec_from_file_location("ladder", SRC / "ladder.py")
ladder = importlib.util.module_from_spec(spec)
sys.path.insert(0, str(SRC))
spec.loader.exec_module(ladder)

stages = [dict(id=s["id"], name=s["name"], goal=s["statement"]) for s in ladder.STAGES]
stage_ids = {s["id"] for s in stages}
steps = []
for l in ladder.L:
    if l.get("ladder", "beginner") != "beginner" or l["stage"] not in stage_ids:
        continue
    steps.append(dict(id=l["id"], stage=l["stage"], title=l["title"], can=l["can"], needs=l.get("needs", [])))

out = HERE / "road-ladder.js"
out.write_text("// Made by tools/build-road.py from the Guitar Skills Ladder (Dave's workspace). Don't edit by hand.\n"
               "window.ROAD_LADDER = " + json.dumps(dict(stages=stages, steps=steps), indent=1, ensure_ascii=False) + ";\n")
print(f"{out.name}: {len(stages)} stages, {len(steps)} steps")
