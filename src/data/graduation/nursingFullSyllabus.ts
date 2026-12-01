import { StudyMaterial, Subject } from '../../types';

export const NURSING_GRAD_SUBJECTS: Subject[] = [
  {
    id: 'sub-grad-nurs-bsc-full',
    code: 'INC-ALL',
    name: 'B.Sc / GNM / Post-Basic Nursing Complete Core (All 4 Years)',
    category: 'nursing',
    branchOrStream: 'B.Sc / GNM / ANM / M.Sc',
    semesterOrClass: 'Years 1–4 (Sem 1–8)',
    description: 'Complete INC Nursing Syllabus: Anatomy & Physiology, Fundamentals, Med-Surg I & II, Pharmacology, OBG, Pediatrics, Mental Health, Community & Nursing Research.',
    iconName: 'Stethoscope',
    colorScheme: 'from-rose-600 to-red-700',
    totalChapters: 32,
    totalMaterials: 14,
    progressPercent: 72
  }
];

export const NURSING_FULL_SYLLABUS_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat-grad-nurs-anat-fund-full',
    title: 'Nursing Year 1 Full Syllabus: Anatomy, Physiology, Fundamentals & Microbiology (Complete)',
    description: 'Complete INC Year 1 syllabus: Systemic Anatomy & Physiology (CVS, Respiratory, Renal, Neuro, Endocrine), Nursing Process ADPIE, Vital Signs, Asepsis, Wound Care & Infection Control.',
    category: 'nursing',
    boardOrUniversity: 'Indian Nursing Council (INC) / KNRUHS / NTRUHS / RGUHS / AIIMS',
    course: 'B.Sc Nursing / GNM (1st Year)',
    branchOrStream: '1st Year Nursing',
    semester: 1,
    subjectId: 'sub-nurs-anat-phys',
    subjectName: 'Anatomy and Physiology',
    chapterTitle: 'Complete Year 1 Full Syllabus (Units 1–8)',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 55,
    pageCount: 74,
    uploadDate: '2026-11-30',
    tags: ['Nursing', 'BScNursing', 'GNM', 'FullSyllabus', 'Anatomy', 'Fundamentals', 'INC'],
    authorOrSource: 'Dr. Sarah Mathews & INC Academic Panel',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 9840,
    downloadsCount: 5410,
    bookmarksCount: 2890,
    contentBody: `# Nursing 1st Year Complete Full-Syllabus Notes (INC Aligned)

## PART I: ANATOMY & PHYSIOLOGY (SYSTEMIC OVERVIEW)
### Unit 1: Cell, Tissues & Musculoskeletal System
- **Epithelial Tissue:** Simple squamous (alveoli/capillaries), Transitional (urinary bladder), Stratified squamous (skin/esophagus).
- **Axial vs Appendicular Skeleton (206 Bones):** Cranial (8), Facial (14), Vertebral Column (7 Cervical, 12 Thoracic, 5 Lumbar, Sacrum, Coccyx), Sternum & 12 Pairs of Ribs.
- **Synovial Joints:** Ball & Socket (Shoulder, Hip), Hinge (Elbow, Knee), Pivot (Atlas-Axis).

### Unit 2: Cardiovascular & Hematological Physiology
- **Heart Conduction:** SA Node (60-100 bpm) -> AV Node (40-60 bpm, 0.1s delay) -> Bundle of His -> Bundle Branches -> Purkinje Fibers (20-40 bpm).
- **Cardiac Output (CO):** CO = Heart Rate (HR) x Stroke Volume (SV). Normal = ~5 L/min.
- **Blood Pressure Formula:** BP = Cardiac Output x Systemic Vascular Resistance (SVR). Normal = 120/80 mmHg.
- **Blood Groups:** O-negative = Universal RBC Donor; AB-positive = Universal Recipient.

### Unit 3: Respiratory & Renal Physiology
- **Lung Volumes:** Tidal Volume (TV = 500 mL), Vital Capacity (VC = 4600 mL). Surfactant (Type II pneumocytes) reduces alveolar surface tension.
- **Nephron (Functional Unit of Kidney):** Glomerular Filtration (GFR normal = 125 mL/min or 180 L/day) -> Tubular Reabsorption (PCT absorbs 65% Na+/H2O & 100% glucose) -> Secretion -> Excretion.
- **RAAS Mechanism:** Decreased renal perfusion -> Renin -> Angiotensin I -> (ACE in lungs) -> Angiotensin II (vasoconstriction + Aldosterone release -> Na+/water retention).

### Unit 4: Nervous & Endocrine Systems
- **12 Cranial Nerves:** I Olfactory, II Optic, III Oculomotor, IV Trochlear, V Trigeminal, VI Abducens, VII Facial, VIII Vestibulocochlear, IX Glossopharyngeal, X Vagus, XI Accessory, XII Hypoglossal.
- **Endocrine Axes:** Anterior Pituitary (GH, TSH, ACTH, FSH, LH, Prolactin), Posterior Pituitary (ADH/Vasopressin, Oxytocin), Thyroid (T3, T4, Calcitonin), Pancreas (Insulin from Beta cells lowers glucose; Glucagon from Alpha cells raises glucose).

---

## PART II: FUNDAMENTALS OF NURSING (INC COMPLETE)
### Unit 5: The Nursing Process (ADPIE)
1. **Assessment:** Subjective data (symptoms reported by patient) & Objective data (vital signs, physical exam, lab results).
2. **Diagnosis (NANDA-I):** Problem + Etiology (related to) + Defining Characteristics (as evidenced by).
3. **Planning:** SMART Goals (Specific, Measurable, Achievable, Realistic, Time-bound).
4. **Implementation:** Independent, Dependent (physician orders), and Collaborative nursing interventions.
5. **Evaluation:** Compare patient response against expected outcomes.

### Unit 6: Vital Signs, Positioning & Medication Safety
- **Normal Adult Vitals:** Temp 36.5–37.5°C (97.7–99.5°F); Pulse 60–100 bpm; Resp 12–20/min; SpO2 95–100%.
- **Therapeutic Positions:**
  - *Fowler's / High Fowler's (60–90°):* Dyspnea, NG tube insertion, aspiration prevention.
  - *Left Lateral (Sim's):* Enema administration, rectal exam, unconscious airway drainage.
  - *Trendelenburg:* Hypovolemic shock (elevated legs), central line placement.
- **10 Rights of Medication Administration:** Right Patient, Drug, Dose, Route, Time, Documentation, Assessment, Reason, Response, Right to Refuse.
`
  },
  {
    id: 'mat-grad-nurs-medsurg-pharm-full',
    title: 'Nursing Year 2 & 3 Full Syllabus: Medical-Surgical Nursing (I & II) & Pharmacology Complete',
    description: 'Complete Med-Surg & Pharmacology syllabus: ABG Interpretation, Shock, MI/HF, COPD, Stroke, Diabetes/DKA, Renal Failure, Dosage Formulas & Emergency Drug Protocols.',
    category: 'nursing',
    boardOrUniversity: 'INC / Health Universities / NCLEX-RN Foundation',
    course: 'B.Sc Nursing / GNM / Post Basic (Years 2 & 3)',
    branchOrStream: 'Med-Surg & Pharmacology',
    semester: 4,
    subjectId: 'sub-nurs-medsurg',
    subjectName: 'Medical-Surgical Nursing (Adult Health)',
    chapterTitle: 'Complete Adult Health & Pharmacology Syllabus',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 60,
    pageCount: 88,
    uploadDate: '2026-11-30',
    tags: ['MedSurg', 'Pharmacology', 'ABG', 'Nursing', 'CarePlans', 'FullSyllabus', 'INC'],
    authorOrSource: 'EduNexus Clinical Nursing Faculty',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 10920,
    downloadsCount: 6140,
    bookmarksCount: 3320,
    contentBody: `# Medical-Surgical Nursing & Clinical Pharmacology — Full Graduation Syllabus

## UNIT 1: Fluid, Electrolyte & Acid-Base Balance (ABG Mastery)
### 1.1 Normal Serum Electrolytes
- **Sodium (Na+):** 135–145 mEq/L | **Potassium (K+):** 3.5–5.0 mEq/L (Critical for cardiac rhythm! Never give IV push KCl!)
- **Calcium (Ca2+):** 8.5–10.5 mg/dL (Hypocalcemia -> Chvostek's & Trousseau's signs)
- **Magnesium (Mg2+):** 1.5–2.5 mEq/L

### 1.2 Arterial Blood Gas (ABG) ROME Rule
Normal Ranges: **pH:** 7.35–7.45 | **PaCO2:** 35–45 mmHg | **HCO3-:** 22–26 mEq/L.
- **Respiratory (Opposite):** pH down + PaCO2 up = Respiratory Acidosis (COPD, hypoventilation); pH up + PaCO2 down = Respiratory Alkalosis (hyperventilation).
- **Metabolic (Equal):** pH down + HCO3- down = Metabolic Acidosis (DKA, renal failure, diarrhea); pH up + HCO3- up = Metabolic Alkalosis (vomiting, NG suction).

---

## UNIT 2: Cardiovascular & Respiratory Emergencies
### 2.1 Acute Coronary Syndrome (MI) — MONA Protocol
- **Morphine** (pain + preload reduction), **Oxygen** (if SpO2 < 90%), **Nitroglycerin** (coronary vasodilation — check BP > 90/60 first), **Aspirin** (325 mg chewed antiplatelet).
- **Biomarkers:** Troponin I/T rises in 3–4 hours, stays elevated 7–10 days (most specific).

### 2.2 Heart Failure & Pulmonary Edema
- **Left-Sided HF (Lungs):** Crackles, orthopnea, pink frothy sputum, S3 gallop.
- **Right-Sided HF (Rest of body):** Jugular Vein Distension (JVD), peripheral edema, hepatomegaly, ascites.
- **COPD Oxygen Rule:** Maintain target SpO2 88–92% (1–2 L/min via nasal cannula) to avoid blunting hypoxic respiratory drive.

---

## UNIT 3: Endocrine, Neurological & Renal Disorders
### 3.1 Diabetic Ketoacidosis (DKA) vs HHS
- **DKA (Type 1):** Blood glucose > 250 mg/dL, Ketonuria, Kussmaul respirations, Metabolic Acidosis. **Priority Treatment:** 1) Isotonic 0.9% NS IV fluids, 2) Regular Insulin IV drip, 3) Monitor & replace K+ (insulin drives K+ into cells).
- **Increased ICP (Cushing's Triad — Late Sign):** Widening pulse pressure (rising systolic BP), Bradycardia, Irregular respirations. Elevate head of bed 30°, keep neck midline, give Mannitol osmotic diuretic.

---

## UNIT 4: Clinical Pharmacology & Dosage Calculations
### 4.1 Essential Nursing Formulas
- **Oral/Parenteral Dose:** Volume to give = (Desired Dose / Available Dose) x Quantity.
- **IV Drip Rate (gtt/min):** (Total Volume in mL x Drop Factor gtt/mL) / Time in minutes.

### 4.2 High-Alert Antidotes Table
- **Heparin -> Protamine Sulfate** | **Warfarin -> Vitamin K (Phytonadione)**
- **Opioids (Morphine) -> Naloxone** | **Benzodiazepines -> Flumazenil**
- **Acetaminophen -> N-Acetylcysteine** | **Magnesium Sulfate -> Calcium Gluconate**
- **Digoxin Toxicity -> Digibind (Digoxin Immune Fab)**

---

## UNIT 5: Nursing Viva & University Exam Prep (10-Mark Essay Questions)
1. Define Myocardial Infarction. Discuss pathophysiology, clinical manifestations, diagnostic evaluation, and draw a NANDA-I Nursing Care Plan with 3 priority diagnoses.
2. Explain the management of a patient admitted with Diabetic Ketoacidosis (DKA).
3. Classify Shock (Hypovolemic, Cardiogenic, Distributive/Septic, Obstructive) and describe emergency nursing interventions.
`
  },
  {
    id: 'mat-grad-nurs-obg-peds-comm-research-full',
    title: 'Nursing Year 3 & 4 Full Syllabus: OBG, Child Health, Mental Health, Community & Research',
    description: 'Complete senior nursing graduation syllabus: Midwifery & Labor, Neonatal Resuscitation & Immunization, Psychiatric Nursing, Community Epidemiology, Biostatistics & Nursing Management.',
    category: 'nursing',
    boardOrUniversity: 'Indian Nursing Council (INC) / M.Sc & B.Sc Final Year',
    course: 'B.Sc / GNM / Post Basic / M.Sc Nursing (Years 3 & 4)',
    branchOrStream: 'OBG, Peds, Psych, CHN, Research',
    semester: 7,
    subjectId: 'sub-grad-nurs-bsc-full',
    subjectName: 'B.Sc / GNM / Post-Basic Nursing Complete Core (All 4 Years)',
    chapterTitle: 'Years 3 & 4 Complete Clinical & Research Syllabus',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 58,
    pageCount: 82,
    uploadDate: '2026-11-30',
    tags: ['OBG', 'Pediatrics', 'MentalHealth', 'CommunityHealth', 'NursingResearch', 'FullSyllabus'],
    authorOrSource: 'Prof. Anitha Devi & INC Senior Curriculum Board',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 8420,
    downloadsCount: 4590,
    bookmarksCount: 2410,
    contentBody: `# Senior Nursing Graduation Full Syllabus (Years 3 & 4)

## UNIT 1: Obstetrics & Gynecological (OBG) Nursing
- **Naegele's Rule (EDD):** First day of LMP + 9 months + 7 days.
- **GTPAL Obstetric Score:** Gravida, Term, Preterm, Abortions, Living children.
- **Preeclampsia & Eclampsia:** BP >= 140/90 mmHg + Proteinuria after 20 weeks gestation. **Drug of Choice for Seizure Prophylaxis:** Magnesium Sulfate (Pritchard Regimen — monitor patellar deep tendon reflexes, respiratory rate >= 12/min, urine output >= 30 mL/hr; Antidote: Calcium Gluconate).
- **Postpartum Hemorrhage (PPH):** Blood loss > 500 mL (vaginal) or > 1000 mL (C-section). #1 Cause: **Uterine Atony** -> Fundal massage + Oxytocin / Methylergometrine / Misoprostol.

## UNIT 2: Child Health (Pediatric) Nursing
- **Developmental Milestones:** Social smile (2 mo), Head control (3–4 mo), Sits without support (6–8 mo), Walks alone (12–15 mo), Birth weight doubles at 5–6 mo & triples at 1 year.
- **National Immunization Schedule Highlights:**
  - At Birth: BCG, OPV-0, Hep-B birth dose.
  - 6, 10, 14 Weeks: Pentavalent (DPT+HepB+Hib), OPV 1-2-3, Rotavirus, PCV, fIPV.
  - 9–12 Months: MR-1 (Measles-Rubella), Vitamin A, JE-1.
- **Tetralogy of Fallot (TOF — Cyanotic CHD):** Pulmonary stenosis, VSD, Overriding aorta, Right ventricular hypertrophy. Manage "Tet Spells" with **Knee-Chest position** + Oxygen + Morphine.

## UNIT 3: Mental Health (Psychiatric) Nursing
- **Therapeutic Communication:** Open-ended questions, active listening, reflection, silence (avoid false reassurance or giving personal advice).
- **Defense Mechanisms:** Projection, Displacement, Rationalization, Reaction Formation, Sublimation (healthy), Regression.
- **Lithium Carbonate (Bipolar Mania):** Therapeutic serum level **0.6–1.2 mEq/L** (> 1.5 toxicity). Maintain normal sodium and fluid intake; monitor tremors, polyuria, ataxia.
- **ECT (Electroconvulsive Therapy):** Pre-medicate with Atropine (reduces secretions), Methohexital/Propofol (anesthesia), Succinylcholine (muscle relaxant).

## UNIT 4: Community Health Nursing & Epidemiology
- **Levels of Prevention:**
  - *Primordial:* Preventing emergence of risk factors (healthy lifestyle education in kids).
  - *Primary:* Specific protection & health promotion (Immunization, Chlorination, Mosquito nets).
  - *Secondary:* Early diagnosis & prompt treatment (Screening: Pap smear, Mammogram, Sputum AFB).
  - *Tertiary:* Disability limitation & Rehabilitation.
- **Cold Chain:** Walk-in Cold Rooms / ILR (+2°C to +8°C) for vaccines; Deep Freezer (-15°C to -25°C) for OPV/Ice packs.

## UNIT 5: Nursing Research, Biostatistics & Management
- **Research Designs:** Experimental (RCT — Manipulation + Control + Randomization), Quasi-experimental, Descriptive, Qualitative (Phenomenology, Ethnography, Grounded Theory).
- **Sampling Techniques:** Probability (Simple Random, Stratified, Cluster, Systematic) vs Non-probability (Convenience, Purposive, Snowball).
- **Measures of Central Tendency & Dispersion:** Mean, Median, Mode; Standard Deviation (SD), Variance.
- **P-value:** p < 0.05 indicates statistically significant rejection of the Null Hypothesis (H0).
`
  }
];
