# Robodad Dad Facts

Tap one button and you get a dad fact or a dad joke. You never know which until it's revealed.

> **Archived.** This project moved to **[Groan-Up Fact Check](https://github.com/saikatsunilganguly-cpu/groan-up-fact-check)**, where the facts, the tiny model and the game now live. [Play it](https://groan-up-fact-check-09pr.onrender.com). This repo stays online as the record of the early sprints.

## What it is

A small end-to-end AI project in three layers:

1. **Verified Dad Facts.** Things teenagers often don't know, each backed by two independent sources and a date it was checked. This is the part you can trust.
2. **A tiny Robodad-voice language model**, trained from scratch with [nanoGPT](https://github.com/karpathy/nanoGPT). It shows the engineering, but it is a style model, not a source of truth.
3. **A spoken demo** with a big "Surprise me" button that serves a random fact or joke and reads it aloud.

## What it is not

The model only knows its training text, so it will sometimes make things up. Anything the model writes is labelled **"AI, may be wrong."** The verified list sits next to it for that reason.

## Repo layout

```
data/      facts, joke pool, voice templates and the scripts that build training text
model/     tokenizer, config, training notes, sampling script   (Sprint 2)
eval/      test prompts, scores, fidelity check                  (Sprint 2)
voice/     audio generation                                      (Sprint 3)
docs/      the demo website, served by GitHub Pages              (Sprint 3)
project/   charter, risk register, sprint reviews and retrospectives
```

## Run the data pipeline

```bash
pip install -r requirements.txt
python data/scripts/validate_facts.py      # checks every fact against the rules
python data/scripts/clean_jokes.py         # builds the filtered joke pool (needs internet)
python data/scripts/build_corpus.py        # builds corpus.txt and instructions.txt
```

## How it's run

This is a delivery project as much as an AI one: a charter, a risk register, four one-week sprints and a retrospective after each. See [`project/`](project/).

## Data and licences

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md). Code is MIT-licensed. This project is separate from the Robodad app.
