import { StudyMaterial, Subject } from '../../types';

export const DEGREE_GRAD_SUBJECTS: Subject[] = [
  {
    id: 'sub-grad-bcom-bba-mba',
    code: 'COM-FULL',
    name: 'B.Com / BBA / MBA Complete Graduation (Accounting, Tax, Finance, Law)',
    category: 'degree',
    branchOrStream: 'B.Com / BBA / MBA',
    semesterOrClass: 'Semesters 1–6 & PG',
    description: 'Full University Syllabus: Financial & Corporate Accounting, Costing & BEP, Income Tax & GST, Financial Management (NPV/IRR/WACC), Marketing & Business Law.',
    iconName: 'Briefcase',
    colorScheme: 'from-blue-600 to-indigo-700',
    totalChapters: 24,
    totalMaterials: 10,
    progressPercent: 78
  },
  {
    id: 'sub-grad-bsc-lifesci',
    code: 'BSC-FULL',
    name: 'B.Sc Complete Graduation (Maths, Physics, Chemistry, Biotech)',
    category: 'degree',
    branchOrStream: 'B.Sc (MPCs / BZC / Biotech)',
    semesterOrClass: 'Semesters 1–6',
    description: 'Full University Syllabus: Real Analysis & Group Theory, Quantum Mechanics & Optics, Coordination Chemistry & IR/NMR Spectroscopy, Molecular Biology & PCR.',
    iconName: 'FlaskConical',
    colorScheme: 'from-emerald-600 to-teal-700',
    totalChapters: 22,
    totalMaterials: 9,
    progressPercent: 70
  },
  {
    id: 'sub-grad-ballb-law',
    code: 'LAW-FULL',
    name: 'BA / LLB Law & Humanities Complete Graduation Syllabus',
    category: 'degree',
    branchOrStream: 'BA / LLB / Political Science',
    semesterOrClass: 'Semesters 1–10',
    description: 'Full University Syllabus: Constitutional Law of India (Articles 12–368), Indian Contract Act, Law of Torts, Jurisprudence, Criminal Law (IPC/BNS) & Macroeconomics.',
    iconName: 'Scale',
    colorScheme: 'from-amber-600 to-rose-700',
    totalChapters: 20,
    totalMaterials: 8,
    progressPercent: 66
  }
];

export const DEGREE_FULL_SYLLABUS_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat-grad-bcom-bba-mba-full',
    title: 'B.Com, BBA & MBA Full Syllabus: Accounting, Costing, Finance, GST & Business Law',
    description: 'Complete 3-year & PG syllabus: Double-Entry & Corporate Accounts, Cost Sheet & Break-Even Analysis, NPV/IRR/WACC Capital Budgeting, GST & Income Tax Computations, and Contract Act.',
    category: 'degree',
    boardOrUniversity: 'OU / AU / DU / Mumbai / Bangalore / Central Universities',
    course: 'B.Com / BBA / MBA',
    branchOrStream: 'Commerce & Management',
    semester: 4,
    subjectId: 'sub-grad-bcom-bba-mba',
    subjectName: 'B.Com / BBA / MBA Complete Graduation (Accounting, Tax, Finance, Law)',
    chapterTitle: 'Complete Commerce & Management Graduation Units',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 55,
    pageCount: 76,
    uploadDate: '2026-11-30',
    tags: ['BCom', 'BBA', 'MBA', 'FullSyllabus', 'Accounting', 'Finance', 'GST', 'BusinessLaw'],
    authorOrSource: 'EduNexus Commerce & Management Faculty',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 9150,
    downloadsCount: 4820,
    bookmarksCount: 2340,
    contentBody: `# B.Com, BBA & MBA — Complete Full-Syllabus Graduation Notes

## UNIT 1: Financial & Corporate Accounting
### 1.1 Accounting Concepts & Conventions
- **Business Entity Concept:** Owner and business are separate legal/accounting entities.
- **Accrual & Matching Concept:** Record revenues when earned and expenses in the period they generate revenue.
- **Conservatism (Prudence):** Anticipate no profits, provide for all probable losses (e.g., Closing Stock valued at Cost or NRV, whichever is lower).

### 1.2 Corporate Accounts (Shares, Debentures & Amalgamation AS-14)
- **Forfeiture & Reissue of Shares:** Capital Reserve = Forfeited amount on reissued shares - Discount allowed on reissue.
- **Amalgamation (AS-14):** Purchase Consideration (Net Assets Method vs Net Payment Method). Pooling of Interests Method (Merger) vs Purchase Method.

---

## UNIT 2: Cost & Management Accounting
### 2.1 Cost Sheet Structure
Prime Cost = Direct Material + Direct Labour + Direct Expenses.
Factory/Works Cost = Prime Cost + Factory Overheads (+ Opening WIP - Closing WIP).
Cost of Production = Works Cost + Office & Admin Overheads.
Total Cost (Cost of Sales) = Cost of Goods Sold + Selling & Distribution Overheads.

### 2.2 Marginal Costing & Break-Even Analysis (CVP)
- **Contribution (C) = Sales (S) - Variable Cost (V) = Fixed Cost (F) + Profit (P).**
- **P/V Ratio = (Contribution / Sales) x 100.**
- **Break-Even Point (Units) = Fixed Cost / Contribution per unit.**
- **Break-Even Point (Value) = Fixed Cost / P/V Ratio.**
- **Margin of Safety = Actual Sales - BEP Sales = Profit / P/V Ratio.**

---

## UNIT 3: Financial Management & Capital Budgeting
### 3.1 Time Value of Money & Cost of Capital (WACC)
- Future Value: FV = PV * (1 + r)^n.
- **Cost of Debt (K_d after tax):** K_d = I * (1 - t) / Net Proceeds.
- **Cost of Equity (CAPM):** K_e = R_f + Beta * (R_m - R_f).
- **WACC (K_o):** w_e * K_e + w_d * K_d + w_p * K_p.

### 3.2 Capital Budgeting Evaluation Rules
1. **NPV (Net Present Value):** PV of Cash Inflows - Initial Investment. Accept if NPV > 0.
2. **IRR (Internal Rate of Return):** Discount rate where NPV = 0. Accept if IRR > WACC.
3. **Payback Period & Profitability Index (PI = PV Inflows / Initial Outlay).**

---

## UNIT 4: Taxation (Income Tax & GST)
- **Five Heads of Income:** 1) Salaries, 2) House Property, 3) Profits & Gains of Business/Profession (PGBP), 4) Capital Gains (Short-term vs Long-term with Indexation), 5) Income from Other Sources.
- **GST Supply & ITC:** CGST + SGST (Intra-state), IGST (Inter-state). Input Tax Credit utilization order: IGST credit first for IGST, then CGST/SGST.

---

## UNIT 5: Business & Corporate Law + Organizational Behavior
- **Indian Contract Act, 1872 (Sec 10 Essentials):** Offer + Acceptance, Lawful Consideration, Capacity to Contract (Major, Sound Mind), Free Consent (no coercion/fraud/undue influence), Lawful Object.
- **Motivation Theories:** Maslow's Hierarchy of Needs, Herzberg's Two-Factor Theory (Hygiene vs Motivators), McGregor's Theory X & Theory Y.
`
  },
  {
    id: 'mat-grad-bca-bsc-cs-mca-full',
    title: 'BCA, B.Sc CS & MCA Full Syllabus: Java, Python, Web Full Stack, Cloud & Software Engg',
    description: 'Complete IT graduation notes: Core Java OOP & Multithreading, Python Data Structures & NumPy/Pandas, HTML/CSS/JS/React/Node, SDLC & Agile Testing, Cloud & Virtualization.',
    category: 'degree',
    boardOrUniversity: 'All Indian Universities (BCA / B.Sc CS / MCA)',
    course: 'BCA / B.Sc CS / MCA',
    branchOrStream: 'Computer Applications',
    semester: 5,
    subjectId: 'sub-deg-bca-bsc',
    subjectName: 'BCA / B.Sc CS / MCA: Python, Java & Web Full Stack',
    chapterTitle: 'Complete Computer Applications Graduation Units',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 55,
    pageCount: 72,
    uploadDate: '2026-11-30',
    tags: ['BCA', 'MCA', 'BScCS', 'FullSyllabus', 'Java', 'Python', 'React', 'Cloud'],
    authorOrSource: 'EduNexus Software Engineering & IT Board',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 10340,
    downloadsCount: 5640,
    bookmarksCount: 2790,
    contentBody: `# BCA, B.Sc (Computer Science) & MCA — Full-Syllabus Graduation Notes

## UNIT 1: Object-Oriented Programming in Java
- **JVM Architecture:** ClassLoader -> Runtime Data Areas (Method Area, Heap, JVM Stacks, PC Registers) -> Execution Engine (JIT Compiler + Garbage Collector).
- **Interface vs Abstract Class:** Abstract classes can have state (non-final fields) & constructors; Interfaces support multiple inheritance of behavior (default/static methods since Java 8).
- **Exception Handling:** Checked (IOException, SQLException — compile-time) vs Unchecked (NullPointerException, ArithmeticException — RuntimeException). try-catch-finally & try-with-resources.
- **Multithreading:** Thread lifecycle (New -> Runnable -> Running -> Blocked/Waiting -> Terminated). Synchronization prevents race conditions.

## UNIT 2: Python Programming & Data Science
- **Core Collections:** List (mutable ordered), Tuple (immutable ordered), Set (unique unordered hash), Dict (O(1) key-value hash map).
- **Pythonic Idioms:** List comprehensions, Generators (yield for lazy memory evaluation), Decorators (@wrapper functions).
- **NumPy & Pandas:** Vectorized ndarray broadcasting; DataFrame groupby(), merge(), dropna(), loc[] vs iloc[].

## UNIT 3: Full-Stack Web Technologies (HTML5, JS, React & Node)
- **JavaScript Event Loop:** Call Stack -> Web APIs -> Microtask Queue (Promises) -> Callback/Macrotask Queue.
- **React Core:** Virtual DOM reconciliation, Functional Components, Hooks (useState, useEffect, useMemo, useContext).
- **REST API Principles:** Stateless HTTP methods — GET (Read), POST (Create), PUT/PATCH (Update), DELETE (Remove); Status Codes (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error).

## UNIT 4: Software Engineering & Testing
- **SDLC Models:** Waterfall, Spiral (risk-driven), Agile Scrum (Sprints, Product Backlog, Daily Standups, Retrospectives).
- **Testing Levels:** Unit Testing -> Integration Testing -> System Testing -> User Acceptance Testing (UAT). Black-box (Equivalence Partitioning, Boundary Value) vs White-box (Cyclomatic Complexity V(G) = E - N + 2P).

## UNIT 5: Cloud Computing & DevOps Basics
- **Service Models:** IaaS (EC2/VMs), PaaS (App Engine/Heroku), SaaS (Gmail/Docs).
- **Containers vs VMs:** Docker containers share the host OS kernel (lightweight, millisecond startup); VMs virtualize full hardware via Hypervisor.
`
  },
  {
    id: 'mat-grad-bsc-science-full',
    title: 'B.Sc Science Full Syllabus: Mathematics, Physics, Chemistry & Biotechnology (Complete)',
    description: 'Complete B.Sc graduation syllabus: Real Analysis & Group Theory, Wave Optics & Quantum Mechanics, Coordination Chemistry & IR/NMR Spectroscopy, Molecular Biology & PCR.',
    category: 'degree',
    boardOrUniversity: 'Central & State Science Universities',
    course: 'B.Sc (MPC / MPCs / BZC / Biotech)',
    branchOrStream: 'B.Sc Pure & Applied Sciences',
    semester: 5,
    subjectId: 'sub-grad-bsc-lifesci',
    subjectName: 'B.Sc Complete Graduation (Maths, Physics, Chemistry, Biotech)',
    chapterTitle: 'Complete B.Sc Science Graduation Units',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 50,
    pageCount: 66,
    uploadDate: '2026-11-30',
    tags: ['BSc', 'Mathematics', 'Physics', 'Chemistry', 'Biotech', 'FullSyllabus'],
    authorOrSource: 'EduNexus Basic & Life Sciences Consortium',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 6840,
    downloadsCount: 3420,
    bookmarksCount: 1690,
    contentBody: `# B.Sc Science Graduation — Complete Multi-Subject Syllabus Notes

## UNIT 1: B.Sc Mathematics — Group Theory & Real Analysis
- **Group (G, *):** Satisfies 1) Closure, 2) Associativity, 3) Identity element e, 4) Inverse for every element. Abelian if a*b = b*a.
- **Lagrange's Theorem:** For any finite group G, the order of every subgroup H divides the order of G (|H| divides |G|).
- **Vector Spaces:** Basis = Linearly independent spanning set; Dimension = number of basis vectors. Rank-Nullity Theorem: Rank(T) + Nullity(T) = dim(V).
- **Real Analysis:** Cauchy Criterion for convergence; Riemann Integrability of continuous and monotonic functions.

## UNIT 2: B.Sc Physics — Optics, Quantum & Solid State
- **Interference & Diffraction:** Newton's Rings (radius r_n proportional to sqrt(n * lambda * R)); Michelson Interferometer; Fraunhofer Diffraction at Single Slit (a sin theta = n lambda).
- **Quantum Mechanics:**
  - de Broglie wavelength: lambda = h / p.
  - Heisenberg Uncertainty Principle: delta_x * delta_p >= h / (4 * pi).
  - Time-Independent Schrodinger Equation: H psi = E psi. Particle in 1D Box: E_n = (n^2 h^2) / (8 m L^2).
- **Solid State Physics:** Bragg's Law for X-Ray Crystal Diffraction: 2 d sin(theta) = n lambda.

## UNIT 3: B.Sc Chemistry — Coordination & Spectroscopy
- **Crystal Field Theory (CFT):** Octahedral splitting of d-orbitals into lower t_2g (d_xy, d_yz, d_xz) and higher e_g (d_x2-y2, d_z2) separated by Delta_o. Strong field ligands (CN-, CO) cause pairing (Low spin); weak field ligands (F-, Cl-, H2O) give High spin.
- **Spectroscopy Essentials:**
  - **IR Spectroscopy:** Identifies functional groups (O-H broad ~3300 cm^-1, C=O sharp ~1715 cm^-1).
  - **1H NMR:** Chemical shift (delta in ppm), Spin-Spin splitting follows **(n + 1) rule** with neighboring equivalent protons.

## UNIT 4: B.Sc Biotechnology / Life Sciences — Molecular Biology
- **Central Dogma:** DNA --(Replication)--> DNA --(Transcription)--> mRNA --(Translation)--> Protein.
- **DNA Replication (Semi-conservative):** Helicase unwinds, Topoisomerase relieves supercoiling, Primase adds RNA primer, DNA Polymerase III synthesizes 5' -> 3' (Leading continuous, Lagging Okazaki fragments), DNA Ligase seals nicks.
- **PCR (Polymerase Chain Reaction):** 1) Denaturation (94°C), 2) Annealing (50–65°C), 3) Extension (72°C with Taq Polymerase). Amplifies DNA 2^n fold.
`
  },
  {
    id: 'mat-grad-bpharm-poly-law-full',
    title: 'B.Pharm, Polytechnic Diploma & BA/LLB Law Full Graduation Syllabus (Complete)',
    description: 'Complete PCI B.Pharm syllabus (Pharmaceutics, Pharmacology, Medicinal Chem), SBTET Polytechnic Engineering (Mechanics, Digital, Microcontrollers), and LLB Constitutional & Contract Law.',
    category: 'degree',
    boardOrUniversity: 'PCI / SBTET / Bar Council / State Universities',
    course: 'B.Pharm / Polytechnic / BA LLB',
    branchOrStream: 'Pharmacy / Diploma / Law',
    semester: 4,
    subjectId: 'sub-grad-ballb-law',
    subjectName: 'BA / LLB Law & Humanities Complete Graduation Syllabus',
    chapterTitle: 'Pharmacy, Polytechnic & Law Full Syllabi',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 55,
    pageCount: 74,
    uploadDate: '2026-11-30',
    tags: ['BPharm', 'Polytechnic', 'LLB', 'Law', 'Constitution', 'FullSyllabus'],
    authorOrSource: 'EduNexus Professional Colleges Advisory Board',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 7520,
    downloadsCount: 3980,
    bookmarksCount: 1840,
    contentBody: `# B.Pharm, Polytechnic Diploma & BA/LLB Law — Full Graduation Syllabi

## PART I: B.PHARM & D.PHARM (PCI SYLLABUS)
### 1. Pharmaceutics & Biopharmaceutics
- **Preformulation:** Solubility, pKa & Henderson-Hasselbalch Equation (pH = pKa + log([A-]/[HA]) for weak acids), Partition Coefficient (Log P), Polymorphism.
- **Sterile Parenterals & Pyrogens:** Autoclave (121°C, 15 psi, 15 min), Dry Heat (160°C, 2 hrs), Membrane Filtration (0.22 micron). LAL Test (Limulus Amebocyte Lysate) detects bacterial endotoxins.
- **Pharmacokinetics:** Volume of Distribution V_d = Dose / C_0; Clearance Cl = k_e * V_d; Half-life t_1/2 = 0.693 / k_e.

### 2. Pharmacognosy & Medicinal Chemistry
- **Alkaloids:** Nitrogenous basic plant secondary metabolites (Morphine, Quinine, Atropine, Vincristine). Tests: Dragendorff's, Mayer's, Wagner's.
- **SAR (Structure-Activity Relationship):** Essential pharmacophore modifications governing receptor affinity and metabolic stability (e.g., beta-lactam ring integrity in Penicillins).

---

## PART II: POLYTECHNIC DIPLOMA (SBTET / DTE)
### 1. Applied Mechanics & Strength of Materials
- **Lami's Theorem:** P / sin(alpha) = Q / sin(beta) = R / sin(gamma) for three coplanar concurrent forces in equilibrium.
- **Centroid & Moment of Inertia:** Parallel Axis Theorem I_AB = I_G + A h^2.
- **Young's Modulus E = Stress / Strain**; Factor of Safety = Ultimate Stress / Working Stress.

### 2. Digital Electronics & 8051 Microcontroller
- **K-Map Minimization:** Group adjacent 1s in powers of 2 (1, 2, 4, 8) to obtain minimal Sum-of-Products (SOP).
- **8051 Microcontroller:** 8-bit CPU, 4 KB on-chip ROM, 128 bytes RAM, 4 parallel 8-bit I/O ports (P0–P3), two 16-bit Timers (T0, T1), Full-duplex UART serial port.

---

## PART III: BA / LLB LAW GRADUATION
### 1. Constitutional Law of India
- **Fundamental Rights (Part III — Articles 12–35):**
  - Art 14: Equality before Law & Equal Protection of Laws.
  - Art 19: Six Fundamental Freedoms (Speech, Assembly, Association, Movement, Residence, Profession).
  - Art 21: Protection of Life and Personal Liberty (*Maneka Gandhi v. Union of India* — Due Process).
  - Art 32: Constitutional Remedies ("Heart & Soul of Constitution" — Dr. B.R. Ambedkar) & 5 Writs: **Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto**.
- **Basic Structure Doctrine:** *Kesavananda Bharati v. State of Kerala (1973)* — Parliament under Art 368 cannot destroy the Basic Structure (Supremacy of Constitution, Secularism, Judicial Review, Federalism).

### 2. Law of Torts & Contracts
- **Strict Liability (*Rylands v. Fletcher*):** Non-natural use of land + escape of dangerous thing.
- **Absolute Liability (*M.C. Mehta v. Union of India*):** Hazardous enterprises owe absolute, non-delegable duty with NO exceptions.
`
  }
];
