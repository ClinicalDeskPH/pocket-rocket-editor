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

## Version 1.2 · Administrator upgrade

The public reader accepts both the original format 1 content and format 2 publications. It remains read-only. Reopen online after closing older app windows to receive the new app shell. A format 2 publication requires reader 1.2 or later. An older reader may keep its last compatible copy.

New diseases use existing specialty categories. Custom medication references are searchable in both Topics and the Drug Guide. A reference entry never adds a formula to the dose calculator.

### Publishing and recovery

- Open the private laptop publisher locally. Use Backups and import → Load JSON to carry forward an earlier export. Keep private HTML backups off GitHub.
- Use Save draft for unfinished entries and Mark ready for the release set. Drafts, tokens and local history are excluded from content.json.
- Use Preview to inspect a card. Review all copied information, references and clinical details before marking it ready. Duplicating a card with alternate orders uses only the main and first pediatric order sets.
- Publish to GitHub compares the ready set with main. Confirm the reviewed changes and use a fine-grained token limited to this repository. The public site changes after Pages deploys.
- History can load a previous local or GitHub content version into the ready set. This leaves private drafts in place. Publish separately to update the website. A restore is a new commit and does not rewrite Git history.

## Version 1.3 · Home and navigation

The reader now opens on Quick access. Existing topic links still open directly. Use the bottom bar for Home, Search, Emergency, Calculators and Favorites. Use All topics to browse the full library. Documents groups existing templates and reporting guides. Favorites and recent topics stay in the current browser. The reader contains no publishing controls.

Close all app windows after the update prompt and reopen online. Confirm v1.3 and Ready offline before disconnecting.

## Version 1.4 · Expanded medical calculators

Open Calculators to find 36 tools. The earlier pediatric, infusion and ward panels remain under More tools and references. Forms run locally with no saved inputs. External reference links require internet. Each result needs independent clinical review. These tools are experimental and cannot establish a diagnosis or authorize treatment. The insulin tool converts an existing IV order only. MELD-Na is historical. BMI-for-age uses WHO 2007 monthly LMS data for months 61–228.

Run node test14.cjs in this folder for software checks. These tests do not constitute clinical validation.

## Version 1.4.1 · Moonlighting review

[Read the update log](MOONLIGHTING.md) or open Moonlighting updates on Home. This release adds 18 topics and revises 64. It leaves existing content.json overrides in place. Review older edits before republishing, since an override can supersede a bundled revision.

## Version 1.5 · Adult electrolytes

Open [Electrolytes](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators/electrolytes) for 20 tools. Five existing calculator routes are retained. Effective osmolality now also has its own form. The full directory has 51 calculators. Run `node test14.cjs` from the repository root for arithmetic and input checks.

MLS Electrolytes pp. 3–4 informed the examples. Three bags with 30 mEq each contain 90 mEq in total. The hypernatremia example changes weight and goal, so its pump setting is excluded. Check every formulation, rate and lab independently against local protocols. Theoretical estimates do not prescribe treatment. Clinical validation is pending.

## Version 1.6.0 · Barrio Doctor

[Open Barrio Doctor](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#barrio) for 20 complaint guides, 18 emergency pathways, ABCDE and transfer prompts, 19 resource settings and a clinician-led disposition review. Resource settings are browser-local. Recheck before each shift. No disposition responses are stored by this module. Online sources need a connection. The four review prompts are not a validated triage scale. Review against local protocols before use.

Run `node barrio.test.cjs` and `node test14.cjs` from the repository root. Close all installed app windows and tabs when Update ready appears, reopen online and check v1.6.0 and Ready offline.

## Version 1.7 · Search and clinical safety

Use Search to filter topics, first actions and orders, pediatric orders, drugs, calculators and symptoms. Selecting a result or pressing Enter keeps up to six terms in memory until reload. Use Home to repeat or clear them. Avoid patient information. Calculator pins, favorite folders and local review flags stay on this browser. Reports are copied for manual review only.

[Safety center](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#safety) checks amounts against verified limits supplied by the clinician. Duplicate screening is limited to exact normalized names and selected aliases. No automatic interaction clearance, dose approval or independent clinical sign-off. Reference years come from citation titles, not review dates.

Run `node search.test.cjs`, `node test14.cjs` and `node barrio.test.cjs` from the repository root.
