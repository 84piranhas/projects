# Claude-models

Claude models in a nutshell: which Claude model, and which effort level, for which task.

Two posters per edition, in French and English:

- **Ingénierie / Engineering**: lineup, model × effort matrix, independent measurements (success, cost per task, hallucination, time), API levers and limits of the data.
- **Direction / Management**: what each model is for, a four-step decision rule and three key messages.

Every figure is labelled by source: Anthropic (official), Artificial Analysis (third party), calculated, or not measured.

## Editions

| Date | Changes |
|---|---|
| 2026-12-23 | Opus 5.6 and Sonnet 5.6 replace the 5.5 models; Artificial Analysis Index v5.1; cost per task at each effort level |
| 2026-11-23 | Fable 5.2 replaces Fable 5.1; Artificial Analysis Index v5.0.1; AA-Omniscience v1.1 |
| 2026-11-01 | First edition |

The list is also in `editions.json`.

## Layout

- `index.html`: bilingual landing page with the current edition and the history.
- `<lang>/<date>/<version>.html`: one page per poster (`fr/…/ingenierie.html`, `fr/…/direction.html`, `en/…/engineering.html`, `en/…/management.html`).
- `src/<date>/`: sources. `fr-*.dc.html` are the French posters exported from the design canvas; `en-*.body.html` hold the English poster markup and reuse the French styles.
- `build.py`: generates the pages, the landing page and `editions.json`.

## Adding an edition

1. Create `src/<date>/` with `fr-eng.dc.html`, `fr-mgmt.dc.html`, `en-eng.body.html`, `en-mgmt.body.html`.
2. Add an entry at the top of `EDITIONS` in `build.py` (labels and change notes in both languages).
3. Run `python3 build.py`. Older editions automatically get an "archived" banner pointing to the current one.
