# Sprint 1 review: Data (14 to 20 December 2026)

## Sprint goal

Repo skeleton, at least 30 verified facts (target 60), a cleaned joke pool with a hand-picked demo list, working `dadify` templates, and generated training text.

## Done by Claude

| Item | Where |
|---|---|
| Repo skeleton, MIT licence, `.gitignore` that blocks secrets | repo root |
| Charter and risk register | `project/charter.md`, `project/risks.md` |
| `ATTRIBUTIONS.md` started | repo root |
| Seven categories: five from the plan plus two fun ones (animal oddities, science and space) | `data/README.md` |
| 31 facts, each with two sources on different sites, status `sources_found` | `data/dad_facts.csv` |
| Fact checker (length, no questions, two independent sources, dates) | `data/scripts/validate_facts.py` |
| Robodad voice lists: 12 openers, 10 closers, 8 nicknames, joke lead-ins, 5 "I don't know" lines | `data/scripts/voice.py` |
| `dadify` script; jokes keep setup and punchline on separate lines | `data/scripts/dadify.py` |
| Joke cleaner: length, blocklist, better-profanity, Reddit clutter, duplicates; writes review and candidate files | `data/scripts/clean_jokes.py`, `data/blocklist.txt` |
| Corpus and instruction builder: 60/40 stories to dad material, Fact / Joke / Surprise me prompts (Surprise me is a 50/50 coin flip), about 10 percent declines, verified facts only by default | `data/scripts/build_corpus.py` |

All scripts were run end to end on stand-in data. The validator passes on the 31 facts.

## Your checklist to close Sprint 1

1. **Check the 31 facts (about 60 to 90 minutes, in batches of ten).** Open `data/dad_facts.csv`. For each row, open both links and confirm each one supports the fact as worded. Then set `status` to `verified` and `date_verified` to the date you checked it, in YYYY-MM-DD format. If a source doesn't hold up, set `status` to `rejected` and tell me; I'll find a replacement. Rows that rely on Wikipedia or a company page are worth a second look (F006, F008, F009, F012).
2. **Run the joke cleaner on Kaggle.** New notebook, Internet on, then: `!pip install datasets better-profanity`, upload or clone the repo, and run `!python data/scripts/clean_jokes.py`. It prints the column names and how many jokes it dropped.
3. **Read the 300-joke review sample.** Open `data/jokes_review_sample.csv` and put `n` in the `ok` column for anything unsuitable. If more than a few fail, add the offending words to `data/blocklist.txt` and run step 2 again.
4. **Hand-pick the demo jokes.** From `data/jokes_demo_candidates.csv`, copy the 300 to 500 best rows into a new file, `data/jokes_demo.csv`, with columns `id,setup,punchline`. Read every one.
5. **Build the training text.** `!python data/scripts/build_corpus.py` on Kaggle. It uses only verified facts, so do step 1 first.
6. **Write the Sprint 1 retrospective** in `project/retro-sprint-1.md` (10 minutes, Sunday 20 December).

## Definition of done

- [x] Repo skeleton, charter and `ATTRIBUTIONS.md` committed
- [ ] At least 30 verified facts, each with two sources (31 sourced; your check pending)
- [x] Working `dadify` script
- [ ] Cleaned joke file and hand-picked demo joke list (script ready; you run it)
- [ ] `corpus.txt` and an instruction file generated (script ready; runs after facts are verified)
- [ ] Sprint 1 retrospective written

## Decisions made this sprint

- **Global facts.** Facts are worded to be true across countries. Where a rule comes from one country's agency (such as tire labels), the fact describes what is common practice rather than naming a law.
- **Two fun categories added:** animal oddities and science and space.
- **Verified facts only in training.** The model never learns a fact a person hasn't checked.
- **Generated data stays out of Git.** TinyStories is share-alike, so the scripts are published and the mixed corpus is not.
- **Strict joke filter.** It drops some innocent jokes; with about 52,000 to choose from, that costs nothing.

## Carried into Sprint 2

- Grow the facts list toward 60 (Sprint 1 target) and 150 (launch).
- Load `instructions.txt` by splitting on `<|end|>`, because joke answers span two lines.
