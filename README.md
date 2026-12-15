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

## Version 1.8 · Clinical safety

Open the [Safety center](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#safety) to review seven targeted safety revisions, dated sources and older references. Open [Drip calculator](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#dripcalc) to compare a label with a preset. Selecting a preset hides rates until concentration matches. No order or patient-specific clearance is generated.

Run the tests with Node, including `node safety.test.cjs`. This release checks structure, references and arithmetic. Independent clinical review remains pending. Old overrides can replace revised text. Check them before republishing.

### Sources added or clarified

- [Acute heart failure · ESC 2023 focused update · Acute and chronic heart failure](https://pubmed.ncbi.nlm.nih.gov/37622666/)
- [Hemoptysis · AFP 2022 · Hemoptysis evaluation and management](https://www.aafp.org/afp/2022/0200/p144.pdf)
- [Cholera & severe dehydration · WHO 2026 · Cholera overview and rehydration](https://www.who.int/news-room/fact-sheets/detail/Cholera)
- [Peritonitis (secondary) · IDSA 2024 · Complicated intra-abdominal infection, assessment and diagnosis](https://www.idsociety.org/practice-guideline/intra-abdominal-infections/)
- [Tetanus · CDC 2026 · Clinical care of established tetanus](https://www.cdc.gov/tetanus/hcp/clinical-care/index.html)
- [Mumps · CDC 2025 · Clinical overview of mumps](https://www.cdc.gov/mumps/hcp/clinical-overview/index.html)
- [Varicella & herpes zoster · CDC 2024 · Clinical overview of varicella](https://www.cdc.gov/chickenpox/hcp/clinical-overview/)
- [Hypokalemia · AFP 2023 · Potassium disorders](https://www.aafp.org/afp/2023/0100/potassium-disorders-hypokalemia-hyperkalemia.pdf)
- [Hypocalcemia · Society for Endocrinology 2016 · Adult acute hypocalcemia](https://pmc.ncbi.nlm.nih.gov/articles/PMC5314808/)
- [Benzodiazepine overdose · AHA 2025 · Special circumstances, benzodiazepine poisoning](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation%E2%81%A0)
- [Hydrocarbon ingestion (kerosene, gasoline) · RCH 2017 · Pediatric hydrocarbon poisoning](https://www.rch.org.au/clinicalguide/guideline_index/Hydrocarbon_poisoning/)
- [Isoniazid (INH) toxicity · AFP 1998 · Isoniazid overdose, historical background only](https://pubmed.ncbi.nlm.nih.gov/9490997/)
- [Antipsychotic toxicity & reactions · RCH 2019 · Pediatric quetiapine poisoning only](https://www.rch.org.au/clinicalguide/guideline_index/Quetiapine_poisoning/)
- [Superior vena cava syndrome · Review 2022 · Malignant superior vena cava syndrome](https://pubmed.ncbi.nlm.nih.gov/35004083/)
- [Neonatal polycythemia · UCSF 2023 · Neonatal polycythemia, infants at least 34 weeks gestation](https://medconnection.ucsfbenioffchildrens.org/polycythemia-guidelines)
- [Common ER & OPD drugs · Philippine National Formulary 2017 · 8th edition, historical listing only](https://caro.doh.gov.ph/wp-content/uploads/2018/04/PNF-8th-edition.pdf)
- [Clinical formulas · Adrogué and Madias 1997 · Sodium prediction equation only](https://pubmed.ncbi.nlm.nih.gov/9083234/)
- [Writing admitting orders & SOAP notes · ISMP 2021 · Error-prone abbreviations and dose designations](https://www.ismp.org/system/files/resources/2021-02/Error%20Prone%20Abbreviations%202021_0.pdf)
- [X-ray views & imaging requests · ACR 2020 · Acute ankle trauma imaging only](https://pubmed.ncbi.nlm.nih.gov/33153549/)
- [Acute otitis media in children · RCH 2021 · Acute otitis media](https://www.rch.org.au/clinicalguide/guideline_index/Acute_otitis_media/)
- [Inhaled foreign body in a child · RCH 2021 · Inhaled foreign bodies](https://www.rch.org.au/clinicalguide/guideline_index/Foreign_bodies_inhaled/)
- [Swallowed objects · batteries, magnets and coins · RCH 2024 · Foreign body ingestion](https://www.rch.org.au/clinicalguide/guideline_index/Foreign_body_ingestion/)
- [Intussusception · RCH 2026 · Intussusception](https://www.rch.org.au/clinicalguide/guideline_index/intussusception/)
- [Candidal diaper dermatitis · RCH 2024 · Nappy rash](https://www.rch.org.au/clinicalguide/guideline_index/Nappy_rash/)
- [Chest pain in children and adolescents · RCH 2023 · Pediatric chest pain](https://www.rch.org.au/clinicalguide/guideline_index/chest_pain/)
- [Hypernatremia in adults · Korean Journal of Internal Medicine 2023 · Adult hypernatremia](https://pmc.ncbi.nlm.nih.gov/articles/PMC10175862/)
- [Adult erythrocytosis · high Hb or hematocrit · CMAJ 2020 · Investigation and management of erythrocytosis](https://pubmed.ncbi.nlm.nih.gov/32778603/)
- [Thrombocytopenia in adults · AFP 2022 · Thrombocytopenia](https://www.aafp.org/afp/2022/0900/thrombocytopenia)
- [Suspected heparin-induced thrombocytopenia · ASH 2018 · HIT pocket guide](https://www.hematology.org/-/media/hematology/files/education/clinicians/guidelines-quality/documents/ash_vte_hit_pocketguide.pdf)
- [Marked leukocytosis · suspected acute leukemia or CML · AFP 2023 · Leukemia evaluation](https://www.aafp.org/afp/2023/0400/leukemia.pdf)
- [Vaginal discharge · vaginitis and cervicitis · CDC 2021 · STI treatment guidelines](https://www.cdc.gov/std/treatment-guidelines/default.htm)
- [DKA & HHS (hyperglycemic crises) · Adult hyperglycemic crises consensus 2024 · Potassium before insulin](https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/)
