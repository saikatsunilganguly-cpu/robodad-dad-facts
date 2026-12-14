# docs/

The demo website. GitHub Pages serves this folder (Settings, Pages, branch `main`, folder `/docs`).

| File | What it is |
|---|---|
| `index.html` | The page: Surprise me, Pick a fact, Ask Robodad (AI, may be wrong) |
| `draw.js` | The Surprise me coin flip, made in the page's own code. `node eval/draw_sim.js` checks it over 1,000 draws. |
| `data/facts.json`, `data/jokes.json` | Built by `voice/export_data.py` from the verified lists |
| `data/ask.json` | Saved model answers, built by `model/ask_samples.py`, each labelled |
| `audio/` | One MP3 per fact, two per joke (`voice/make_audio.py`) |

To try it on your computer: `python -m http.server` inside this folder, then open http://localhost:8000. Opening the file directly won't load the data.
