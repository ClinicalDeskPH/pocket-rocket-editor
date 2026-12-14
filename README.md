# Pocket Rocket Reader

[Open the read-only app](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/). This independent, noncommercial adaptation uses [Moonlighter’s Pocket Rocket](https://github.com/Zoltrak-web/pocket-rocket) content and icons. Content licensed under CC BY-NC-SA 4.0. See LICENSE. Clinical information is unverified. Check it independently before use.

Install from Safari with Share → Add to Home Screen or use Install app in Chrome. Open online and wait for Ready offline. External websites need internet. Reopen online to load published updates. If an update arrives while using the app, select New edition to reload when convenient.

Earlier local drafts remain separate from published content. Download previous local drafts from the original browser profile before clearing its storage.

## Publishing

Only GitHub users with repository write permissions can publish to main. Review and replace the root content.json with the complete set of revised topics. Commit only the JSON file. Never include patient information. The reader loads this file on startup and keeps a local copy for offline use. An empty changes object restores the original topics. Previous commits can be restored via GitHub.

For app shell changes increment the cache version in sw.js and offState in index.html. Close all app windows and reopen to activate a waiting update.

## Version 1.1 · 15 December 2026

The pediatric panel requires age and weight. Changing age clears an estimated weight. Enter whole days for newborns. Age cutoffs use approximate day equivalents for months and years. Confirm eligibility independently at boundaries.

Copy Rx now requires a measured weight. Fixed doses must exactly fit the supported 0.1 mL steps below 5 mL or 0.5 mL steps from 5 mL. These are software constraints. Verify the measuring device. The app blocks copying when the candidate dose at the maximum allowed frequency exceeds a configured daily limit. These checks apply only to rows with structured limits. There is no record of previous doses or duplicate products. The oral liquids panel uses the original app's conservative limits. Verify the order, indication, formulation and local protocol independently.

The daily Holliday–Segar calculation and hourly 4–2–1 approximation are separate. The hourly calculation retains the original 100 mL/h application cap and displays it when applied. The daily value is uncapped arithmetic. Neither estimate accounts for clinical restrictions or neonatal requirements.

### References checked for this release

- [AHA pediatric bradycardia with a pulse, 2025](https://professional.heart.org/en/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-PALS-Bradycardia-250121.pdf) for atropine limits in the specified indication.
- [NICE NG29, section 1.4](https://www.nice.org.uk/guidance/ng29/chapter/recommendations) and [RCH intravenous fluids](https://www.rch.org.au/clinicalguide/guideline_index/Intravenous_fluids/) for maintenance estimates.
- [FDA acetaminophen](https://www.fda.gov/drugs/safe-use-over-counter-pain-relievers-and-fever-reducers/acetaminophen) for the total daily limit in people aged 12 and older.
- [AAP oral liquid measurement guidance](https://publications.aap.org/pediatrics/article/135/4/e20150072/33600/Metric-Units-and-the-Preferred-Dosing-of-Orally) for measurement principles.

### Testing and clinical review

Run `node calculator-tests.cjs` in this directory. Tests cover all 102 pediatric rows, all 19 infusion calculations and representative ward inputs. These are software tests. Independent clinical review of all underlying regimens remains pending. Verify each entry against current primary sources before clinical use.
