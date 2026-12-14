# Attributions

Every dataset, library and tool this project uses, with its licence. Kept up to date from day one.

| Name | Link | Licence | Used for |
|---|---|---|---|
| Dad jokes dataset (shuttie/dadjokes) | https://huggingface.co/datasets/shuttie/dadjokes | Apache 2.0 | Joke pool for training and the hand-picked demo list |
| TinyStories | https://huggingface.co/datasets/roneneldan/TinyStories | CDLA-Sharing-1.0 | Simple-English base text for pretraining (share-alike: the mixed corpus is not published, only the scripts that rebuild it) |
| Hugging Face `datasets` | https://github.com/huggingface/datasets | Apache 2.0 | Loading datasets |
| better-profanity | https://github.com/snguyenthanh/better_profanity | MIT | Second-pass profanity filter for jokes |
| nanoGPT | https://github.com/karpathy/nanoGPT | MIT | Model and training code (Sprint 2) |
| Hugging Face `tokenizers` | https://github.com/huggingface/tokenizers | Apache 2.0 | Byte-level BPE tokenizer (Sprint 2) |
| PyTorch | https://github.com/pytorch/pytorch | BSD-3-Clause | Training and running the model (Sprint 2) |
| `huggingface_hub` | https://github.com/huggingface/huggingface_hub | Apache 2.0 | Uploading checkpoints (Sprint 2) |

**Licences to re-check before each release.** Dataset and tool licences can change. Confirm each licence above on its project page before v0.1 and tick it here:

- [ ] shuttie/dadjokes · [ ] TinyStories · [ ] datasets · [ ] better-profanity · [ ] nanoGPT · [ ] tokenizers · [ ] PyTorch · [ ] huggingface_hub

## Dad Facts

The facts in `data/dad_facts.csv` are written in this project's own words. Each row links its two sources. Those sources belong to their publishers; the links are there so anyone can check the fact.

To be added when used: Kokoro-82M or Azure Speech (Sprint 3), Weights & Biases (optional).
