# Sprint 2 review: Model (21 to 27 December 2026)

## Sprint goal

Train the tokenizer and a tiny Robodad model from scratch, instruction-tune it to answer "Tell me a ..." and "Surprise me." prompts, and evaluate it honestly.

## Done by Claude (14 December)

| Item | Where |
|---|---|
| Tokenizer and data prep: 8,000-token byte-level BPE with `<|pad|>`, `<|endoftext|>`, `<|user|>`, `<|dad|>`, `<|end|>`; uint16 data files and `meta.pkl` | `model/prepare_data.py` |
| Pretraining config based on nanoGPT's small example (6 layers, 6 heads, 384 dimensions, block 256) | `model/config/train_robodad.py` |
| Instruction-tuning config (resume, learning rate 10 times lower, constant rate) | `model/config/finetune_robodad.py` |
| Own sampling script with the Robodad tokenizer and stop token | `model/robodad.py` |
| 20 held-out test prompts: 8 fact, 5 joke, 3 either, 4 should-decline | `eval/prompts.csv` |
| One evaluation script: held-out answers with score columns, fidelity check against verified facts, 100-prompt Surprise me split | `eval/check.py` |
| Kaggle notebook that runs everything, including the Sprint 1 carry-overs (5,000-joke pool, TinyStories mix) | `model/robodad_train.ipynb` |

**Smoke test.** The whole pipeline ran end to end on CPU with a deliberately tiny model (0.23 million parameters, 300 + 300 steps) and stand-in stories. Pretraining loss fell from 7.6 to 2.5 and tuning loss from 5.5 to 2.2. The output was gibberish, as expected at that size, and `eval/check.py` correctly failed it on the Surprise me split. That proves the evaluation can catch a bad model.

nanoGPT is pinned to commit `3adf61e` (12 November 2025), read before use: it reads the vocabulary size from `meta.pkl`, and `torch.compile` is turned off because it fails on older Kaggle GPUs.

## Your steps (about 1 hour, mostly waiting)

1. **Push the repo** so Kaggle can clone it (Sprint 1 changes are still local):
   `git add . && git commit -m "Sprint 2: model, eval and Kaggle notebook" && git push`
2. **Kaggle:** sign in, verify your phone number (needed for GPUs), then Create, New Notebook, File, Import Notebook, and upload `model/robodad_train.ipynb`.
3. **Settings:** Accelerator **GPU T4 x2**, Internet **On**. Optional: Add-ons, Secrets, add `HF_TOKEN` (a Hugging Face token with write access) to upload checkpoints.
4. **Run the cells in order.** Cell 3 also does the Sprint 1 carry-overs. Pretraining (cell 5) takes roughly 10 to 20 minutes.
5. **Download** the `results` folder from the Output panel and send me `results.csv`, `surprise_split.json` and `loss_curve.png`. I'll pre-fill draft scores for `results.csv` for you to confirm, and fix anything the evaluation flags.

## Definition of done

- [ ] Tokenizer and base model trained, checkpoints on Hugging Face
- [ ] Instruction-tuned model answers "Tell me a ..." and "Surprise me." in voice, as both facts and jokes
- [ ] Evaluation table and fidelity check committed
- [ ] Surprise me split: neither type below 30 percent
- [ ] Sprint 2 retrospective written

## If something goes wrong

| Symptom | Fix |
|---|---|
| `CUDA error: no kernel image` or similar | Switch the accelerator to GPU T4 x2 |
| Out of memory | In cell 5 add `--batch_size=32` after the config name |
| Surprise split fails | Tell me; I'll rebalance the Surprise me examples and you re-run cells 8 to 10 |
| Validation loss rises during tuning | Stop cell 8; the best checkpoint is already saved |
