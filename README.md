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

## Version 1.9 · Targeted clinical review

240 topics including five new entries. Open [Safety](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#safety) for changes. The summaries below cover selected questions. Prior recommendations elsewhere may still need reconciliation. Review local overrides, drug formulations and hospital protocols before clinical use. External references require connectivity. Independent clinician review pending.

### Hypertensive emergency & acute severe hypertension

Assess acute organ injury first. The Philippine recommendations against routine IV labetalol and IV hydralazine are conditional.

- [Philippine CPG 2024 · acute severe BP elevation](https://pmc.ncbi.nlm.nih.gov/articles/PMC12856959/)
- [DailyMed · IV nicardipine dosing and monitoring](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=372a4381-7302-4df7-81bb-a9521907f867)

### Bronchial asthma — acute exacerbation

GINA 2026 separates acute treatment by severity and age. Reassess before repeating bronchodilators.

- [GINA 2026 · acute care Boxes 9-6 and 12-7](https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf)
- [GINA 2026 · primary care Figure 9](https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf#page=36)

### Bronchial asthma — chronic (OPD)

Check inhaler technique, adherence, exacerbations and access to an ICS-containing regimen at follow-up.

- [GINA 2026 · strategy report](https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf)

### Type 2 diabetes mellitus

Cardiorenal indications can guide drug selection independently of HbA1c or prior metformin.

- [ADA 2026 · Standards of Care section 9](https://diabetesjournals.org/care/article/49/Supplement_1/S183/163934/9-Pharmacologic-Approaches-to-Glycemic-Treatment)

### Anemia & thalassemia

Interpret ferritin by age, menstruation, pregnancy and inflammatory status. A single cutoff cannot cover every patient.

- [ASH 2026 · diagnosis of iron deficiency](https://ashpublications.org/bloodadvances/article/10/21/7353/570502/American-Society-of-Hematology-2026-guidelines-for)

### Pleural effusion & empyema

At pleural pH exactly 7.20, suspected parapneumonic infection is in the high-risk group.

- [BTS 2023 · pleural infection](https://thorax.bmj.com/content/thoraxjnl/early/2023/08/08/thorax-2023-220304.full.pdf)

### Chronic heart failure (OPD)

Document HF phenotype and cause before choosing long-term therapy.

- [ESC 2026 · heart failure assessment](https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/heart-failure)

### Goiter & thyroid nodule

Distinguish evaluation of a known nodule from population screening.

- [DOH Philippines 2021 · differentiated thyroid cancer](https://doh-gabay.telehealth.ph/view_guideline.php?id=158)

### Acute glomerulonephritis

KDIGO 2025 provides separate guidance for suspected IgA nephropathy.

- [KDIGO 2025 · IgA nephropathy, practice point 1.2.1](https://kdigo.org/wp-content/uploads/2024/08/KDIGO-2025-IgAN-IgAV-Guideline.pdf)

### Sepsis & septic shock

Review resistant gram-negative risk and prior isolates. Use local susceptibility data.

- [IDSA 2026 · resistant gram-negative infections](https://www.idsociety.org/practice-guideline/amr-guidance/)

### Refeeding syndrome · adult risk and monitoring

New topic · Arrhythmia, dyspnea, confusion or new weakness after restarting intake needs urgent monitored assessment.

- [NICE CG32 · adult nutrition support 2017, Box 1](https://www.nice.org.uk/guidance/cg32/chapter/Recommendations)

### Catheter-related bloodstream infection · suspected CRBSI

New topic · Shock, new organ dysfunction or rigors during line use require immediate sepsis assessment.

- [IDSA 2009 · intravascular catheter infection, older guideline](https://www.idsociety.org/practice-guideline/iv-catheter/)
- [ICU catheter consensus 2020 · paired cultures](https://pmc.ncbi.nlm.nih.gov/articles/PMC7477021/)

### Hearing loss · screening and urgent referral

New topic · Adult sudden hearing loss over ≤3 days within the last 30 days without an external or middle ear explanation needs ENT or emergency assessment within 24 hours.

- [Philippine PHEX 2023 · hearing screening](https://doh-gabay.telehealth.ph/view_guideline.php?id=113)
- [NICE QS185 2019 · sudden adult hearing loss](https://www.nice.org.uk/guidance/qs185/chapter/Quality-statement-2-Sudden-onset-of-hearing-loss)

### Head and neck cancer · recognition and referral

New topic · Stridor, airway compromise or major bleeding requires emergency transfer and airway support.

- [Philippine DOH 2023 · head and neck cancer](https://doh-gabay.telehealth.ph/view_guideline.php?id=118)
- [NICE NG12 2015 · suspected cancer section 1.8](https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer)

### Antiphospholipid syndrome · diagnostic work-up

New topic · Suspected acute thrombosis, pulmonary embolism, stroke or rapidly evolving organ failure needs emergency care.

- [ACR/EULAR 2023 · APS classification](https://pubmed.ncbi.nlm.nih.gov/37635643/)
- [Antiphospholipid antibody testing 2021 · persistence and interference](https://pmc.ncbi.nlm.nih.gov/articles/PMC8592860/)


## Version 2.0 · Smart calculators

[Calculators](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators) opens the new tools alongside the existing calculator library. Context links are generated from individual medication and fluid lines, including published edits. Their presence indicates a possible calculation, never endorsement of a drug, route or dose. Use the return link to reopen the original order tab. No value is inferred from the order.

- [IV infusion](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators/pump) converts in both directions. For a weight-based per-minute order, mL/h = dose × kg × 60 ÷ concentration in matching units. Use the final volume. For gravity fluids, use the separate fluid calculator. Check products, compatibility and device limits independently.
- [Oral dose and supply](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators/oral) uses a clinician-entered prescription and per-dose and daily ceilings. Fixed schedules only. Check achievable precision and actual packaging. Clipboard copies persist separately.
- [Dose to volume](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators/volume), [weight-based amount](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators/weightdose) and [serum magnesium](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators/magnesium) display the calculation. Medication salts and serum concentrations are different quantities.

Patient fields are optional and kept in memory. Save, then apply to compatible fields after confirming the patient. Use Clear patient before every switch. Check all remaining fields. Do not enter identifiers. Allergies and pregnancy are reminders and do not trigger interaction screening. Clinical review is pending. Run node smart.test.cjs alongside the existing test scripts.

## Version 2.1 · Emergency mode

Open [Emergency](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#emergency) for 18 searchable pathways. The initial prompts use the existing emergency library. The full protocols and order links use current topic entries, including published edits. Review them against local procedures. No new doses or clinical clearance rules are introduced.

Each pathway includes a reassessment prompt, transfer handoff, local resources and links to relevant tools. The optional reminder uses a clinician-selected interval of 1–120 minutes. It shows one visual countdown in the current tab. Clearing the patient, leaving the page or reloading cancels it. Browser suspension can delay the display. Use independent clinical timing and monitoring. No background notifications or patient records are created.

Run node emergency.test.cjs in addition to the previous checks. General references are the [Resuscitation Council UK ABCDE approach](https://www.resus.org.uk/library/abcde-approach) and the [WHO Emergency Care Toolkit](https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/emergency-and-critical-care/emergency-care-toolkit).

## Version 2.2 · Philippine CPGs

[Search 20 offline summaries](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#cpg) from Home, OPD or All topics. Each summary links to DOH GABAY online. These are selected questions from different editions. The date on a summary does not certify the rest of the linked topic. Check newer orders and full eligibility criteria.

Revised diabetes screening and uncomplicated cystitis criteria. Removed an illustrative costing dose from the leptospirosis prophylaxis text. Calculator formulas are unchanged.

## Version 2.4 · Pediatric Dose Assistant

[Open the assistant](https://tristanmarkmulles-creator.github.io/pocket-rocket-editor/#calculators/pediatric). This standalone oral calculator uses measured kg, age in completed years and a verified single-ingredient regimen. Coverage is intentionally limited to ages 2–11 and 5–80 kg. Available examples are paracetamol or ibuprofen for acute pain and a selected three-day azithromycin regimen for bacterial otitis media. It also accepts verified fixed oral doses with user-supplied limits. Review the embedded sources and local protocols. Do not combine schedules with other calculators.

Check the label, oral syringe graduations, previous doses and time since the last dose. Exact conversions only. The tablet option requires suitability confirmation and allows halves only when explicitly confirmed. The calculator does not choose therapy, evaluate disease, verify time intervals or adjust for comorbidities. Values are transient and independent of the shared patient panel.

Run node pediatric.test.cjs index.html for arithmetic and simulated form tests.
