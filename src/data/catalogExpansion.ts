import { Subject, StudyMaterial, MCQQuestion } from '../types';

export const EXPANDED_SUBJECTS: Subject[] = [
  // ================= SCHOOLS (CLASSES 1 TO 10) =================
  {
    id: 'sub-school-primary-1to5',
    code: 'SCH-PRI',
    name: 'Primary Foundation (Classes 1–5): Maths, English & EVS',
    category: 'school',
    branchOrStream: 'CBSE / ICSE / State Board',
    semesterOrClass: 'Classes 1–5',
    description: 'Phonics, Grammar, Number Sense, Fractions, Shapes, Animals, Plants & Our Environment.',
    iconName: 'Smile',
    colorScheme: 'from-emerald-500 to-teal-500',
    totalChapters: 12,
    totalMaterials: 18,
    progressPercent: 85
  },
  {
    id: 'sub-school-middle-6to8',
    code: 'SCH-MID',
    name: 'Middle School Core (Classes 6–8): Maths, Science & Social',
    category: 'school',
    branchOrStream: 'CBSE / ICSE / State Board',
    semesterOrClass: 'Classes 6–8',
    description: 'Integers, Linear Equations, Algebraic Expressions, Force & Pressure, Microorganisms, History & Civics.',
    iconName: 'BookOpen',
    colorScheme: 'from-teal-500 to-cyan-600',
    totalChapters: 16,
    totalMaterials: 24,
    progressPercent: 72
  },
  {
    id: 'sub-school-class9',
    code: 'SCH-C9',
    name: 'Class 9 Complete Syllabus (Maths, Science & Social)',
    category: 'school',
    branchOrStream: 'CBSE / ICSE / State Board',
    semesterOrClass: 'Class 9',
    description: 'Number Systems, Polynomials, Triangles, Motion & Laws of Force, Gravitation, Atoms & Molecules, Cell Biology.',
    iconName: 'Atom',
    colorScheme: 'from-cyan-600 to-blue-600',
    totalChapters: 15,
    totalMaterials: 22,
    progressPercent: 64
  },

  // ================= INTERMEDIATE (1ST & 2ND YEAR — MPC, BiPC, MEC, CEC) =================
  {
    id: 'sub-inter-maths1',
    code: 'IMA101',
    name: 'Intermediate 1st Year Mathematics (1A & 1B)',
    category: 'intermediate',
    branchOrStream: 'MPC',
    semesterOrClass: '1st Year (Class 11)',
    description: 'Functions, Matrices, Vectors, Trigonometry, Straight Lines, 3D Geometry, Limits & Differentiation.',
    iconName: 'Calculator',
    colorScheme: 'from-amber-500 to-orange-600',
    totalChapters: 14,
    totalMaterials: 22,
    progressPercent: 74
  },
  {
    id: 'sub-inter-phy1',
    code: 'IPH101',
    name: 'Intermediate 1st Year Physics (Junior Inter)',
    category: 'intermediate',
    branchOrStream: 'MPC / BiPC',
    semesterOrClass: '1st Year (Class 11)',
    description: 'Units & Dimensions, Motion in a Plane, Laws of Motion, Work-Energy-Power, Rotational Motion, Thermodynamics.',
    iconName: 'Zap',
    colorScheme: 'from-orange-500 to-red-500',
    totalChapters: 14,
    totalMaterials: 19,
    progressPercent: 60
  },
  {
    id: 'sub-inter-mec-cec',
    code: 'ICM201',
    name: 'MEC & CEC: Economics, Commerce & Accountancy',
    category: 'intermediate',
    branchOrStream: 'MEC / CEC',
    semesterOrClass: '1st & 2nd Year',
    description: 'Micro & Macroeconomics, National Income, Partnership Accounts, Company Accounts, Business Organization & Civics.',
    iconName: 'TrendingUp',
    colorScheme: 'from-indigo-500 to-purple-600',
    totalChapters: 12,
    totalMaterials: 18,
    progressPercent: 79
  },

  // ================= B.TECH ENGINEERING (ALL BRANCHES, SEM 1-8) =================
  {
    id: 'sub-btech-sem1-math',
    code: 'MA101BS',
    name: 'Engineering Mathematics I & II (All Branches)',
    category: 'btech',
    branchOrStream: 'Common (Sem 1 & 2)',
    semesterOrClass: 'Semester 1 & 2',
    description: 'Matrices & Eigenvalues, Multivariable Calculus, Differential Equations, Laplace & Fourier Transforms.',
    iconName: 'Calculator',
    colorScheme: 'from-blue-600 to-indigo-600',
    totalChapters: 6,
    totalMaterials: 16,
    progressPercent: 88
  },
  {
    id: 'sub-btech-sem1-c',
    code: 'CS102ES',
    name: 'Programming for Problem Solving (C Language)',
    category: 'btech',
    branchOrStream: 'Common (Sem 1)',
    semesterOrClass: 'Semester 1',
    description: 'Pointers, Arrays, Structures, Dynamic Memory Allocation, File Handling & Recursion in C.',
    iconName: 'Code',
    colorScheme: 'from-sky-600 to-blue-700',
    totalChapters: 5,
    totalMaterials: 14,
    progressPercent: 92
  },
  {
    id: 'sub-btech-eee-machines',
    code: 'EE401PC',
    name: 'Electrical Machines & Power Systems (EEE)',
    category: 'btech',
    branchOrStream: 'EEE',
    semesterOrClass: 'Semester 4 / 5',
    description: 'DC Generators, Transformers, 3-Phase Induction Motors, Synchronous Machines & Transmission Lines.',
    iconName: 'Zap',
    colorScheme: 'from-amber-600 to-red-600',
    totalChapters: 5,
    totalMaterials: 12,
    progressPercent: 52
  },
  {
    id: 'sub-btech-mech-thermo',
    code: 'ME301PC',
    name: 'Engineering Thermodynamics & Fluid Mechanics (MECH)',
    category: 'btech',
    branchOrStream: 'Mechanical',
    semesterOrClass: 'Semester 3 / 4',
    description: 'Laws of Thermodynamics, Entropy, Carnot/Rankine/Otto Cycles, Bernoulli Equation & Boundary Layer.',
    iconName: 'Flame',
    colorScheme: 'from-orange-600 to-rose-600',
    totalChapters: 6,
    totalMaterials: 14,
    progressPercent: 61
  },
  {
    id: 'sub-btech-civil-struct',
    code: 'CE401PC',
    name: 'Structural Analysis & Concrete Technology (CIVIL)',
    category: 'btech',
    branchOrStream: 'Civil',
    semesterOrClass: 'Semester 4 / 5',
    description: 'Bending Moment & Shear Force, Trusses, Slope Deflection, RCC Limit State Design & Soil Mechanics.',
    iconName: 'Layers',
    colorScheme: 'from-teal-600 to-emerald-700',
    totalChapters: 5,
    totalMaterials: 11,
    progressPercent: 48
  },

  // ================= NURSING COLLEGES (ANM, GNM, B.Sc, Post Basic, M.Sc) =================
  {
    id: 'sub-nurs-micro-nutr',
    code: 'NUR103',
    name: 'Microbiology, Nutrition & Biochemistry',
    category: 'nursing',
    branchOrStream: 'B.Sc / GNM Nursing',
    semesterOrClass: '1st Year / Sem 2',
    description: 'Sterilization & Disinfection, Immunity, Hospital Waste Management, Macronutrients, Vitamins & Balanced Diet.',
    iconName: 'FlaskConical',
    colorScheme: 'from-pink-600 to-rose-600',
    totalChapters: 7,
    totalMaterials: 14,
    progressPercent: 72
  },
  {
    id: 'sub-nurs-obg-peds',
    code: 'NUR302',
    name: 'OBG (Midwifery) & Child Health Nursing',
    category: 'nursing',
    branchOrStream: 'ANM / GNM / B.Sc',
    semesterOrClass: '3rd & 4th Year',
    description: 'Antenatal Care, Normal Labor Stages, Partograph, APGAR Scoring, Neonatal Resuscitation & Pediatric Immunization.',
    iconName: 'HeartPulse',
    colorScheme: 'from-rose-500 to-pink-600',
    totalChapters: 8,
    totalMaterials: 19,
    progressPercent: 58
  },
  {
    id: 'sub-nurs-mental-research',
    code: 'NUR401',
    name: 'Mental Health Nursing, Research & Management',
    category: 'nursing',
    branchOrStream: 'B.Sc / Post Basic / M.Sc',
    semesterOrClass: '4th Year / M.Sc',
    description: 'Therapeutic Communication, Psychiatric Emergencies, Research Sampling & Biostatistics, Ward Management.',
    iconName: 'BrainCircuit',
    colorScheme: 'from-purple-600 to-rose-600',
    totalChapters: 7,
    totalMaterials: 15,
    progressPercent: 45
  },

  // ================= DEGREE, POLYTECHNIC, PHARMACY & PG COLLEGES =================
  {
    id: 'sub-deg-bcom-bba',
    code: 'DEG-COM1',
    name: 'B.Com & BBA: Financial Accounting & Business Law',
    category: 'degree',
    branchOrStream: 'B.Com / BBA / MBA',
    semesterOrClass: 'Sem 1–6 (Degree)',
    description: 'Double Entry Bookkeeping, Balance Sheets, GST, Cost Accounting, Indian Contract Act & Corporate Management.',
    iconName: 'Briefcase',
    colorScheme: 'from-indigo-600 to-blue-700',
    totalChapters: 8,
    totalMaterials: 20,
    progressPercent: 76
  },
  {
    id: 'sub-deg-bca-bsc',
    code: 'DEG-BCA1',
    name: 'BCA / B.Sc CS / MCA: Python, Java & Web Full Stack',
    category: 'degree',
    branchOrStream: 'BCA / B.Sc / MCA',
    semesterOrClass: 'Sem 1–6 (Degree/PG)',
    description: 'OOP Concepts in Java, Python Data Science, HTML5/CSS3/React, SQL Relational Databases & Software Engineering.',
    iconName: 'Code',
    colorScheme: 'from-violet-600 to-purple-700',
    totalChapters: 8,
    totalMaterials: 22,
    progressPercent: 84
  },
  {
    id: 'sub-deg-bpharm',
    code: 'PHARM-101',
    name: 'B.Pharm & D.Pharm: Pharmaceutics & Medicinal Chemistry',
    category: 'degree',
    branchOrStream: 'B.Pharm / D.Pharm',
    semesterOrClass: 'Sem 1–8 (Pharmacy)',
    description: 'Dosage Forms, Pharmacognosy, SAR of Drugs, Pharmaceutical Analysis, GMP & Regulatory Affairs.',
    iconName: 'Pill',
    colorScheme: 'from-emerald-600 to-teal-700',
    totalChapters: 9,
    totalMaterials: 17,
    progressPercent: 63
  },
  {
    id: 'sub-deg-polytechnic',
    code: 'POLY-DIP1',
    name: 'Polytechnic Diploma: Applied Mechanics & Digital Electronics',
    category: 'degree',
    branchOrStream: 'Polytechnic / Diploma',
    semesterOrClass: 'Sem 1–6 (Diploma)',
    description: 'Engineering Drawing, Workshop Technology, Logic Gates, Flip-Flops, Microcontrollers & Industrial Automation.',
    iconName: 'Cpu',
    colorScheme: 'from-cyan-600 to-indigo-700',
    totalChapters: 7,
    totalMaterials: 15,
    progressPercent: 69
  },
  {
    id: 'sub-deg-competitive',
    code: 'COMP-ALL',
    name: 'Competitive Exams Vault: JEE, NEET, GATE & Aptitude',
    category: 'degree',
    branchOrStream: 'Entrance & Career Prep',
    semesterOrClass: 'All Aspirants',
    description: 'Quantitative Aptitude, Logical Reasoning, Verbal Ability, GATE CS/ECE Core Notes, NEET & JEE Formula Handbooks.',
    iconName: 'Award',
    colorScheme: 'from-amber-500 to-rose-600',
    totalChapters: 10,
    totalMaterials: 26,
    progressPercent: 55
  }
];

export const EXPANDED_MATERIALS: StudyMaterial[] = [
  // ---- SCHOOLS (CLASSES 1 TO 10) ----
  {
    id: 'mat-sch-pri-01',
    title: 'Classes 1–5 Complete Foundation PDF: English Grammar, Maths & EVS',
    description: 'Colorful, kid-friendly illustrated PDF notes covering Parts of Speech, Tenses, Fractions, Decimals, Geometry basics, and Plants/Solar System.',
    category: 'school',
    boardOrUniversity: 'CBSE / ICSE / State Board',
    course: 'Classes 1–5 (Primary School)',
    branchOrStream: 'Primary',
    semester: 1,
    subjectId: 'sub-school-primary-1to5',
    subjectName: 'Primary Foundation (Classes 1–5): Maths, English & EVS',
    chapterTitle: 'Complete Primary Booster Pack',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 15,
    pageCount: 28,
    uploadDate: '2026-11-10',
    tags: ['Class1', 'Class2', 'Class3', 'Class4', 'Class5', 'Primary', 'PDF'],
    authorOrSource: 'EduNexus Primary Teachers Guild',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 4520,
    downloadsCount: 2150,
    bookmarksCount: 840,
    contentBody: `# Classes 1 to 5 Complete Foundation Study PDF

## Part 1: Primary Mathematics Essentials
1. **Place Value & Number Sense:** Ones, Tens, Hundreds, Thousands, Ten-Thousands.
2. **Fractions Made Visual:**
   - Half = 1/2, Quarter = 1/4, Three-Quarters = 3/4.
   - Addition of Like Fractions: (a/c) + (b/c) = (a + b)/c.
3. **Perimeter & Area Basics:**
   - Perimeter of Square = 4 x side
   - Perimeter of Rectangle = 2 x (length + breadth)

## Part 2: English Grammar & Vocabulary
- **Nouns:** Names of person, place, animal, or thing.
- **Verbs:** Action words (run, jump, read, learn).
- **Adjectives:** Describing words (bright sun, tall tree, smart student).

## Part 3: Environmental Studies (EVS)
- **Parts of a Plant:** Roots (absorb water), Stem (supports plant), Leaves (make food via photosynthesis using sunlight), Flowers & Seeds.
- **Our Solar System:** Sun + 8 Planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune).
`
  },
  {
    id: 'mat-sch-mid-01',
    title: 'Classes 6–8 Complete Science & Maths Revision PDF Bundle',
    description: 'Master PDF notes for Middle School: Algebraic Identities, Linear Equations, Force & Pressure, Light, Coal & Petroleum, and Indian Constitution.',
    category: 'school',
    boardOrUniversity: 'CBSE / ICSE / State Board',
    course: 'Classes 6–8 (Middle School)',
    branchOrStream: 'Middle School',
    semester: 1,
    subjectId: 'sub-school-middle-6to8',
    subjectName: 'Middle School Core (Classes 6–8): Maths, Science & Social',
    chapterTitle: 'Classes 6, 7 & 8 Combined Notes',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 22,
    pageCount: 36,
    uploadDate: '2026-11-12',
    tags: ['Class6', 'Class7', 'Class8', 'NCERT', 'Algebra', 'Science', 'PDF'],
    authorOrSource: 'NCERT Academic Panel',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 5140,
    downloadsCount: 2480,
    bookmarksCount: 1020,
    contentBody: `# Middle School (Classes 6–8) Complete Revision PDF

## 1. Key Algebraic Identities (Class 7 & 8)
- (a + b)^2 = a^2 + 2ab + b^2
- (a - b)^2 = a^2 - 2ab + b^2
- (a + b)(a - b) = a^2 - b^2
- (x + a)(x + b) = x^2 + (a + b)x + ab

## 2. Force, Pressure & Friction
- **Force:** A push or a pull acting on an object. SI Unit: **Newton (N)**.
- **Pressure = Force / Area.** SI Unit: **Pascal (Pa)** or N/m^2.
  - *Why do school bags have wide straps?* Increasing surface area reduces pressure on shoulders!

## 3. Microorganisms: Friend and Foe
- **Lactobacillus** converts milk into curd.
- **Rhizobium** fixes atmospheric nitrogen in leguminous plant root nodules.
- **Alexander Fleming (1929)** discovered **Penicillin**, the first antibiotic.
`
  },
  {
    id: 'mat-sch-c9-01',
    title: 'Class 9 Complete Physics, Chemistry & Maths Master PDF Notes',
    description: 'Newton’s Three Laws of Motion, Universal Law of Gravitation, Mole Concept, Cell Organelles, Heron’s Formula & Congruence of Triangles.',
    category: 'school',
    boardOrUniversity: 'CBSE / State Board',
    course: 'Class 9',
    branchOrStream: 'Secondary',
    semester: 1,
    subjectId: 'sub-school-class9',
    subjectName: 'Class 9 Complete Syllabus (Maths, Science & Social)',
    chapterTitle: 'Class 9 Full Term Notes',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 28,
    pageCount: 44,
    uploadDate: '2026-11-15',
    tags: ['Class9', 'Physics', 'Newton', 'MoleConcept', 'Triangles', 'PDF'],
    authorOrSource: 'EduNexus Secondary Faculty',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 6200,
    downloadsCount: 3100,
    bookmarksCount: 1410,
    contentBody: `# Class 9 Master Study Notes PDF

## 1. Equations of Motion (Uniform Acceleration)
1. v = u + at
2. s = ut + (1/2)at^2
3. v^2 - u^2 = 2as

## 2. Newton’s Laws of Motion
- **First Law (Inertia):** An object stays at rest or in uniform motion unless acted upon by an external unbalanced force.
- **Second Law:** Rate of change of momentum is directly proportional to applied force: F = ma.
- **Third Law:** Every action has an equal and opposite reaction.

## 3. Mole Concept (Chemistry)
- **Avogadro Number (N_A):** 6.022 x 10^23 particles per mole.
- **Number of Moles (n):** Given Mass / Molar Mass.

## 4. Heron’s Formula (Mathematics)
For a triangle with sides a, b, c and semi-perimeter s = (a + b + c)/2:
Area = sqrt(s(s - a)(s - b)(s - c))
`
  },

  // ---- INTERMEDIATE (1ST & 2ND YEAR — MPC, BiPC, MEC, CEC) ----
  {
    id: 'mat-inter-math1-01',
    title: 'Inter 1st Year Maths 1A & 1B: Matrices, Vectors, Straight Lines & Calculus PDF',
    description: 'Complete solved theorem proofs, Cramer’s Rule, Matrix Inversion, Dot & Cross Product of Vectors, and Standard Limits formulas.',
    category: 'intermediate',
    boardOrUniversity: 'TSBIE / BIEAP / CBSE Class 11',
    course: 'Intermediate 1st Year',
    branchOrStream: 'MPC',
    semester: 1,
    subjectId: 'sub-inter-maths1',
    subjectName: 'Intermediate 1st Year Mathematics (1A & 1B)',
    chapterTitle: 'Matrices, Vectors & Differentiation',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 30,
    pageCount: 42,
    uploadDate: '2026-11-14',
    tags: ['Inter1stYear', 'Maths1A', 'Maths1B', 'Matrices', 'Calculus', 'PDF'],
    authorOrSource: 'Prof. M. Venkat Reddy (Senior Lecturer)',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 5400,
    downloadsCount: 2800,
    bookmarksCount: 1290,
    contentBody: `# Intermediate 1st Year Mathematics (1A & 1B) Complete PDF

## 1. Matrices & Determinants (Maths 1A)
- **Inverse of Matrix A:** A^-1 = adj(A) / det(A), provided det(A) != 0.
- **Cramer’s Rule:** x = Delta_1 / Delta, y = Delta_2 / Delta, z = Delta_3 / Delta.
- **Cayley-Hamilton Theorem:** Every square matrix satisfies its own characteristic equation.

## 2. Straight Lines & Locus (Maths 1B)
- **Slope-Intercept Form:** y = mx + c
- **Distance from point (x1, y1) to line ax + by + c = 0:**
  d = |ax1 + by1 + c| / sqrt(a^2 + b^2)

## 3. Limits & Derivatives
- lim (x -> 0) [sin(x) / x] = 1
- lim (x -> 0) [(e^x - 1) / x] = 1
- d/dx (x^n) = n * x^(n-1)
- Product Rule: d/dx (uv) = u(dv/dx) + v(du/dx)
`
  },
  {
    id: 'mat-inter-mec-cec-01',
    title: 'Intermediate MEC & CEC: Complete Accountancy, Economics & Civics PDF',
    description: 'Final Accounts with Adjustments, Depreciation Methods, Law of Demand & Elasticity, Indian Constitution & Fundamental Rights.',
    category: 'intermediate',
    boardOrUniversity: 'BIE Telangana / AP / CBSE Commerce',
    course: 'Intermediate 1st & 2nd Year',
    branchOrStream: 'MEC / CEC',
    semester: 2,
    subjectId: 'sub-inter-mec-cec',
    subjectName: 'MEC & CEC: Economics, Commerce & Accountancy',
    chapterTitle: 'Commerce, Accountancy & Economics Master Guide',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 25,
    pageCount: 38,
    uploadDate: '2026-11-16',
    tags: ['MEC', 'CEC', 'Accountancy', 'Economics', 'Commerce', 'PDF'],
    authorOrSource: 'Dr. K. Lakshmi Narayana (Dept. of Commerce)',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 3920,
    downloadsCount: 1850,
    bookmarksCount: 790,
    contentBody: `# MEC & CEC Complete Commerce, Accountancy & Economics PDF

## 1. Golden Rules of Accounting
1. **Personal Account:** Debit the receiver, Credit the giver.
2. **Real Account:** Debit what comes in, Credit what goes out.
3. **Nominal Account:** Debit all expenses and losses, Credit all incomes and gains.

## 2. Depreciation Formulae
- **Straight Line Method:** Annual Depreciation = (Original Cost - Scrap Value) / Estimated Useful Life.
- **Written Down Value (WDV):** Applied annually on diminishing book balance.

## 3. Law of Demand (Economics)
Other things remaining constant (ceteris paribus), when the price of a commodity increases, its quantity demanded decreases, and vice-versa.
- **Price Elasticity of Demand (E_d):** (% Change in Quantity Demanded) / (% Change in Price).
`
  },

  // ---- B.TECH ENGINEERING (ALL BRANCHES, SEM 1 TO 8) ----
  {
    id: 'mat-btech-m1-01',
    title: 'B.Tech Sem 1 & 2: Engineering Mathematics I & II Complete PDF Notes',
    description: 'Unit-wise notes covering Rank of Matrix, Eigenvalues & Eigenvectors, Cayley-Hamilton, Taylor’s Series, Multiple Integrals & Laplace Transforms.',
    category: 'btech',
    boardOrUniversity: 'JNTU / OU / VTU / Anna Univ / Autonomous',
    course: 'B.Tech 1st Year (All Branches)',
    branchOrStream: 'Common (Sem 1 & 2)',
    semester: 1,
    subjectId: 'sub-btech-sem1-math',
    subjectName: 'Engineering Mathematics I & II (All Branches)',
    chapterTitle: 'Matrices, Calculus & Differential Equations',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 35,
    pageCount: 52,
    uploadDate: '2026-11-05',
    tags: ['BTech', 'M1', 'M2', 'Eigenvalues', 'Laplace', 'Sem1', 'PDF'],
    authorOrSource: 'Prof. S. Ramanujan Chair (Applied Maths)',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 8420,
    downloadsCount: 4650,
    bookmarksCount: 2100,
    contentBody: `# B.Tech Engineering Mathematics I & II Master PDF

## Unit 1: Linear Algebra — Matrices & Eigenvalues
- **Characteristic Equation:** |A - lambda * I| = 0.
- **Properties of Eigenvalues:**
  1. Sum of eigenvalues = Trace of Matrix A.
  2. Product of eigenvalues = Determinant |A|.
  3. Eigenvalues of A^-1 are 1/lambda_i.

## Unit 2: Multivariable Calculus & Jacobians
- **Jacobian of (u, v) w.r.t (x, y):** J = det([du/dx, du/dy], [dv/dx, dv/dy]).
- **Maxima & Minima of f(x, y):** Find r = f_xx, s = f_xy, t = f_yy. If rt - s^2 > 0 and r > 0 -> Local Minimum!

## Unit 3: Laplace Transforms
- L{e^(at)} = 1 / (s - a)
- L{sin(at)} = a / (s^2 + a^2)
- L{cos(at)} = s / (s^2 + a^2)
`
  },
  {
    id: 'mat-btech-c-01',
    title: 'B.Tech Sem 1: C Programming Complete Notes, Pointers & Lab Programs PDF',
    description: 'Full semester notes on Control Flow, Functions, Recursion, Pointers, Dynamic Memory (malloc/calloc), Structures, and 25 solved Lab Record programs.',
    category: 'btech',
    boardOrUniversity: 'All Engineering Universities',
    course: 'B.Tech 1st Year',
    branchOrStream: 'All Branches',
    semester: 1,
    subjectId: 'sub-btech-sem1-c',
    subjectName: 'Programming for Problem Solving (C Language)',
    chapterTitle: 'Pointers, Structures & File I/O',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 30,
    pageCount: 46,
    uploadDate: '2026-11-08',
    tags: ['CProgramming', 'Pointers', 'BTechSem1', 'LabRecord', 'PDF'],
    authorOrSource: 'Dept. of CSE Foundation Lab',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 7310,
    downloadsCount: 3920,
    bookmarksCount: 1740,
    contentBody: `# C Programming & Lab Manual Complete PDF

## 1. Pointers & Dynamic Memory Allocation
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5;
    int *arr = (int*)malloc(n * sizeof(int));
    for(int i = 0; i < n; i++) arr[i] = (i + 1) * 10;
    for(int i = 0; i < n; i++) printf("%d ", arr[i]);
    free(arr);
    return 0;
}
\`\`\`

## 2. malloc() vs calloc()
- **malloc(size):** Allocates single block of uninitialized (garbage) memory.
- **calloc(num, size):** Allocates multiple blocks and initializes every byte to **0**.
`
  },
  {
    id: 'mat-btech-eee-01',
    title: 'B.Tech EEE: Electrical Machines & Power Systems Complete PDF Notes',
    description: 'Transformer EMF equation, equivalent circuit, DC Motor speed control, 3-Phase Induction Motor Torque-Slip characteristics & Power Flow.',
    category: 'btech',
    boardOrUniversity: 'JNTU / VTU / Anna Univ',
    course: 'B.Tech EEE',
    branchOrStream: 'EEE',
    semester: 4,
    subjectId: 'sub-btech-eee-machines',
    subjectName: 'Electrical Machines & Power Systems (EEE)',
    chapterTitle: 'Transformers & Induction Machines',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 28,
    pageCount: 40,
    uploadDate: '2026-11-11',
    tags: ['EEE', 'Transformers', 'InductionMotor', 'PowerSystems', 'PDF'],
    authorOrSource: 'Prof. R. Subramanyam (Dept. of EEE)',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 3120,
    downloadsCount: 1580,
    bookmarksCount: 640,
    contentBody: `# B.Tech EEE: Electrical Machines Complete PDF

## 1. Single-Phase Transformer EMF Equation
$$E_{rms} = 4.44 \\cdot f \\cdot N \\cdot \\Phi_m$$
- Core losses (Iron losses) = Hysteresis Loss + Eddy Current Loss (Constant at constant V & f).
- Maximum Efficiency occurs when: **Variable Copper Loss = Constant Iron Loss**.

## 2. 3-Phase Induction Motor
- **Synchronous Speed:** N_s = (120 * f) / P rpm.
- **Per-Unit Slip:** s = (N_s - N_r) / N_s.
`
  },
  {
    id: 'mat-btech-mech-01',
    title: 'B.Tech Mechanical: Thermodynamics, Rankine/Otto Cycles & Fluid Mechanics PDF',
    description: 'First & Second Law of Thermodynamics, Entropy generation, Air-standard Otto & Diesel cycles, Bernoulli’s theorem & Reynolds number.',
    category: 'btech',
    boardOrUniversity: 'All Engineering Universities',
    course: 'B.Tech Mechanical',
    branchOrStream: 'Mechanical',
    semester: 3,
    subjectId: 'sub-btech-mech-thermo',
    subjectName: 'Engineering Thermodynamics & Fluid Mechanics (MECH)',
    chapterTitle: 'Thermodynamic Cycles & Fluid Dynamics',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 26,
    pageCount: 39,
    uploadDate: '2026-11-13',
    tags: ['Mechanical', 'Thermodynamics', 'FluidMechanics', 'OttoCycle', 'PDF'],
    authorOrSource: 'Dr. P. K. Deshmukh (Mechanical Engg)',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 2890,
    downloadsCount: 1410,
    bookmarksCount: 590,
    contentBody: `# Mechanical Engineering: Thermodynamics & Fluid Mechanics PDF

## 1. Carnot Cycle & Maximum Thermal Efficiency
$$\\eta_{Carnot} = 1 - \\frac{T_L}{T_H}$$
where temperatures are in Kelvin (K).

## 2. Otto Cycle (Spark Ignition Engines)
$$\\eta_{Otto} = 1 - \\frac{1}{r^{\\gamma - 1}}$$
where r = compression ratio, gamma = C_p / C_v = 1.4 for air.

## 3. Bernoulli’s Energy Equation (Incompressible Steady Flow)
$$\\frac{P}{\\rho g} + \\frac{v^2}{2g} + z = \\text{Constant}$$
`
  },
  {
    id: 'mat-btech-civil-01',
    title: 'B.Tech Civil: Structural Analysis, RCC Design (IS 456) & Soil Mechanics PDF',
    description: 'Complete civil engineering formulas & unit notes: Shear Force & Bending Moment diagrams, Limit State Method (IS 456:2000), Terzaghi’s Bearing Capacity.',
    category: 'btech',
    boardOrUniversity: 'JNTU / VTU / GATE Civil',
    course: 'B.Tech Civil',
    branchOrStream: 'Civil',
    semester: 5,
    subjectId: 'sub-btech-civil-struct',
    subjectName: 'Structural Analysis & Concrete Technology (CIVIL)',
    chapterTitle: 'Structures, RCC & Geotech',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 25,
    pageCount: 35,
    uploadDate: '2026-11-14',
    tags: ['Civil', 'IS456', 'StructuralAnalysis', 'RCC', 'PDF'],
    authorOrSource: 'Prof. A. K. Verma (Civil Dept)',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 2450,
    downloadsCount: 1190,
    bookmarksCount: 510,
    contentBody: `# Civil Engineering: Structural Analysis & RCC Design PDF

## 1. Bending Equation
$$\\frac{M}{I} = \\frac{\\sigma}{y} = \\frac{E}{R}$$

## 2. RCC Limit State Design (IS 456:2000)
- Partial safety factor for Concrete = 1.50
- Partial safety factor for Steel = 1.15
- Minimum grade of RCC concrete for moderate exposure = M25.
`
  },

  // ---- NURSING COLLEGES (ANM, GNM, B.Sc, M.Sc) ----
  {
    id: 'mat-nurs-obg-01',
    title: 'OBG & Midwifery + Pediatric Nursing Complete Revision PDF Notes',
    description: 'Four Stages of Normal Labor, Partograph plotting, Preeclampsia/Eclampsia management (MgSO4), APGAR Score & National Immunization Schedule.',
    category: 'nursing',
    boardOrUniversity: 'Indian Nursing Council (INC) / KNRUHS / NTRUHS',
    course: 'B.Sc / GNM / ANM Nursing',
    branchOrStream: 'OBG & Pediatrics',
    semester: 6,
    subjectId: 'sub-nurs-obg-peds',
    subjectName: 'OBG (Midwifery) & Child Health Nursing',
    chapterTitle: 'Labor Stages, APGAR & Immunization',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 28,
    pageCount: 44,
    uploadDate: '2026-11-15',
    tags: ['Nursing', 'OBG', 'Midwifery', 'Pediatrics', 'APGAR', 'INC', 'PDF'],
    authorOrSource: 'Prof. Anitha Devi, M.Sc (OBG Nursing)',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 5310,
    downloadsCount: 2740,
    bookmarksCount: 1380,
    contentBody: `# OBG & Child Health Nursing Comprehensive PDF

## 1. Four Stages of Normal Labor
- **Stage 1 (Cervical Stage):** Onset of true labor pains to full cervical dilation (10 cm). Phases: Latent (0-3 cm), Active (4-7 cm), Transition (8-10 cm).
- **Stage 2 (Expulsion Stage):** Full cervical dilation to delivery of the fetus.
- **Stage 3 (Placental Stage):** Delivery of fetus to expulsion of placenta & membranes (AMTSL: Oxytocin 10 IU IM).
- **Stage 4 (Observation Stage):** First 1-2 hours post-delivery monitoring vitals and uterine tone (lochia & fundus).

## 2. APGAR Score Assessment (1 min & 5 min post-birth)
- **A**ppearance (Skin color)
- **P**ulse (Heart rate > 100 bpm = 2)
- **G**rimace (Reflex irritability)
- **A**ctivity (Muscle tone)
- **R**espiration (Strong cry = 2)
*Score 7-10: Normal; 4-6: Moderate depression; 0-3: Severe distress requiring immediate neonatal resuscitation.*
`
  },
  {
    id: 'mat-nurs-micro-01',
    title: 'Nursing Microbiology, Sterilization & Nutrition Complete PDF Notes',
    description: 'Autoclaving protocols, Biomedical Waste color-coded bins (Yellow, Red, White, Blue), Immunity types, Vitamins deficiency disorders & Therapeutic Diets.',
    category: 'nursing',
    boardOrUniversity: 'INC Curricula',
    course: 'B.Sc / GNM Nursing',
    branchOrStream: '1st Year Nursing',
    semester: 2,
    subjectId: 'sub-nurs-micro-nutr',
    subjectName: 'Microbiology, Nutrition & Biochemistry',
    chapterTitle: 'Infection Control & Clinical Nutrition',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 20,
    pageCount: 30,
    uploadDate: '2026-11-16',
    tags: ['Microbiology', 'Nutrition', 'BMW', 'Autoclave', 'Nursing', 'PDF'],
    authorOrSource: 'Dept. of Nursing Foundations',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 4100,
    downloadsCount: 2050,
    bookmarksCount: 910,
    contentBody: `# Microbiology, Infection Control & Nutrition for Nurses

## 1. Biomedical Waste (BMW) Segregation Rules
- **Yellow Bin:** Anatomical waste, soiled dressings, cotton swabs, expired medicines (Incineration).
- **Red Bin:** Contaminated recyclable plastic waste — IV tubing, catheters, syringes without needles, gloves (Autoclaving).
- **White Puncture-Proof Container:** Sharps, needles, scalpels, blades.
- **Blue Box:** Broken glassware, metallic body implants, medicine vials.

## 2. Autoclave Parameters (Moist Heat Sterilization)
- Temperature: **121°C**, Pressure: **15 lbs/sq.inch**, Holding Time: **15–20 minutes**.
`
  },

  // ---- DEGREE, POLYTECHNIC, PHARMACY & COMPETITIVE COLLEGES ----
  {
    id: 'mat-deg-bcom-01',
    title: 'B.Com & BBA Master PDF: Corporate Accounting, GST & Business Management',
    description: 'Complete degree college study PDF covering Issue of Shares & Debentures, Amalgamation, GST Input Tax Credit, and Henri Fayol’s 14 Principles.',
    category: 'degree',
    boardOrUniversity: 'OU / AU / DU / Central & State Universities',
    course: 'B.Com / BBA',
    branchOrStream: 'Commerce & Management',
    semester: 4,
    subjectId: 'sub-deg-bcom-bba',
    subjectName: 'B.Com & BBA: Financial Accounting & Business Law',
    chapterTitle: 'Corporate Accounting & Management Principles',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 25,
    pageCount: 38,
    uploadDate: '2026-11-17',
    tags: ['BCom', 'BBA', 'MBA', 'Accounting', 'GST', 'Degree', 'PDF'],
    authorOrSource: 'Prof. V. Narasimha Rao (Commerce Faculty)',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 4820,
    downloadsCount: 2390,
    bookmarksCount: 1120,
    contentBody: `# B.Com & BBA Complete Corporate Accounting & Management PDF

## 1. Accounting Equation & Balance Sheet
$$\\text{Assets} = \\text{Liabilities} + \\text{Shareholders' Equity}$$

## 2. GST Framework in India
- **CGST + SGST:** Intra-state supply of goods/services.
- **IGST:** Inter-state supply.
- **Input Tax Credit (ITC):** Tax paid on inputs can be set off against output tax liability.

## 3. Fayol’s Core Principles of Management
Division of Work, Authority & Responsibility, Discipline, Unity of Command, Unity of Direction, Scalar Chain, Esprit de Corps.
`
  },
  {
    id: 'mat-deg-bca-01',
    title: 'BCA / B.Sc CS / MCA Complete PDF: Python, Java OOP & Full-Stack Web Notes',
    description: 'Comprehensive college PDF covering Java Inheritance/Polymorphism, Python Pandas & NumPy, React Hooks, REST APIs, and SQL Joins.',
    category: 'degree',
    boardOrUniversity: 'All Degree & PG Universities',
    course: 'BCA / B.Sc CS / MCA',
    branchOrStream: 'Computer Applications',
    semester: 5,
    subjectId: 'sub-deg-bca-bsc',
    subjectName: 'BCA / B.Sc CS / MCA: Python, Java & Web Full Stack',
    chapterTitle: 'OOP, Python & Database Integration',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 30,
    pageCount: 48,
    uploadDate: '2026-11-18',
    tags: ['BCA', 'MCA', 'BScCS', 'Java', 'Python', 'SQL', 'PDF'],
    authorOrSource: 'EduNexus Software Engineering Board',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 5980,
    downloadsCount: 3180,
    bookmarksCount: 1560,
    contentBody: `# BCA / B.Sc CS / MCA Full-Stack & OOP Complete PDF

## 1. Four Pillars of Object-Oriented Programming (Java)
1. **Encapsulation:** Binding data and methods inside a class with private fields and getters/setters.
2. **Abstraction:** Hiding complex implementation details (Interfaces & Abstract classes).
3. **Inheritance:** Reusing properties from parent classes (extends).
4. **Polymorphism:** Method Overloading (Compile-time) & Method Overriding (Runtime).

## 2. Essential SQL Joins Cheat Sheet
- **INNER JOIN:** Returns matching rows in both tables.
- **LEFT JOIN:** All rows from left table + matching rows from right.
- **GROUP BY + HAVING:** Filter aggregated groups (e.g., HAVING COUNT(*) > 5).
`
  },
  {
    id: 'mat-deg-pharm-01',
    title: 'B.Pharm & D.Pharm: Pharmaceutics, Tablets & Pharmacokinetics PDF Notes',
    description: 'Tablet coating defects, Sterile Parenterals, ADME (Absorption, Distribution, Metabolism, Excretion), Bioavailability & GMP standards.',
    category: 'degree',
    boardOrUniversity: 'PCI (Pharmacy Council of India) / JNTU / RGUHS',
    course: 'B.Pharm / D.Pharm',
    branchOrStream: 'Pharmacy',
    semester: 4,
    subjectId: 'sub-deg-bpharm',
    subjectName: 'B.Pharm & D.Pharm: Pharmaceutics & Medicinal Chemistry',
    chapterTitle: 'Dosage Forms & Biopharmaceutics',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 24,
    pageCount: 34,
    uploadDate: '2026-11-18',
    tags: ['BPharm', 'DPharm', 'Pharmacy', 'PCI', 'ADME', 'PDF'],
    authorOrSource: 'Dr. S. K. Kulkarni (M.Pharm, Ph.D)',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 3640,
    downloadsCount: 1920,
    bookmarksCount: 840,
    contentBody: `# B.Pharm & D.Pharm: Pharmaceutics & Biopharmaceutics PDF

## 1. Tablet Manufacturing Defects & Remedies
- **Capping:** Partial/complete separation of top/bottom crown -> Reduce punch speed, add binder.
- **Lamination:** Separation of tablet into two or more distinct horizontal layers.
- **Picking & Sticking:** Material adhering to punch faces -> Polish punches, optimize lubricant (Magnesium Stearate).

## 2. Pharmacokinetics (ADME)
- **Bioavailability (F):** Fraction of administered drug reaching systemic circulation unchanged (IV = 100%).
- **First-Pass Metabolism:** Hepatic metabolism before systemic circulation after oral administration.
`
  },
  {
    id: 'mat-deg-poly-01',
    title: 'Polytechnic Diploma Complete PDF: Digital Electronics & Applied Mechanics',
    description: 'SBTET / State Technical Board Diploma notes: Number systems, K-Map simplification, Flip-Flops (SR, JK, D), Trusses & Center of Gravity.',
    category: 'degree',
    boardOrUniversity: 'SBTET / DTE State Polytechnic Boards',
    course: 'Polytechnic Diploma',
    branchOrStream: 'Diploma ECE / EEE / Mech / CSE',
    semester: 3,
    subjectId: 'sub-deg-polytechnic',
    subjectName: 'Polytechnic Diploma: Applied Mechanics & Digital Electronics',
    chapterTitle: 'Logic Gates, K-Maps & Mechanics',
    materialType: 'pdf_notes',
    language: 'en',
    readTimeMinutes: 22,
    pageCount: 32,
    uploadDate: '2026-11-19',
    tags: ['Polytechnic', 'Diploma', 'SBTET', 'DigitalElectronics', 'PDF'],
    authorOrSource: 'Polytechnic Senior Faculty Forum',
    verificationStatus: 'verified',
    isPremiumOnly: false,
    viewsCount: 4210,
    downloadsCount: 2240,
    bookmarksCount: 930,
    contentBody: `# Polytechnic Diploma Master Study Notes PDF

## 1. Boolean Algebra & De Morgan’s Laws
- (A + B)' = A' . B'
- (A . B)' = A' + B'
- **Universal Gates:** NAND and NOR gates can implement any Boolean logic function.

## 2. Flip-Flop Truth Summary
- **SR Flip-Flop:** S=1, R=0 -> Set (1); S=0, R=1 -> Reset (0); S=1, R=1 -> Invalid/Race.
- **JK Flip-Flop:** Eliminates invalid state; J=1, K=1 -> Toggles output!
`
  },
  {
    id: 'mat-deg-comp-01',
    title: 'All Competitive Exams PDF: Quantitative Aptitude, Reasoning & JEE/NEET/GATE Formulas',
    description: 'Complete master handbook for Campus Placements, JEE, NEET, GATE, SSC & Banking: Shortcuts for Percentages, Time-Work, Permutations & Core Formulas.',
    category: 'degree',
    boardOrUniversity: 'National Competitive & Entrance Exams',
    course: 'Competitive & Entrance Prep',
    branchOrStream: 'JEE / NEET / GATE / Placements',
    semester: 1,
    subjectId: 'sub-deg-competitive',
    subjectName: 'Competitive Exams Vault: JEE, NEET, GATE & Aptitude',
    chapterTitle: 'Master Formula & Aptitude Handbook',
    materialType: 'formula_sheet',
    language: 'en',
    readTimeMinutes: 35,
    pageCount: 54,
    uploadDate: '2026-11-20',
    tags: ['JEE', 'NEET', 'GATE', 'Aptitude', 'Placements', 'Competitive', 'PDF'],
    authorOrSource: 'EduNexus National Exam Academy',
    verificationStatus: 'official',
    isPremiumOnly: false,
    viewsCount: 9640,
    downloadsCount: 5420,
    bookmarksCount: 3120,
    contentBody: `# All-in-One Competitive Exams & Aptitude Formula PDF

## 1. Quantitative Aptitude Golden Shortcuts
- **Time, Speed & Distance:** Average Speed for equal distances at x & y = (2xy) / (x + y).
- **Boats & Streams:** Downstream = u + v; Upstream = u - v.
- **Compound Interest:** A = P(1 + R/100)^n.
- **Permutations & Combinations:** nPr = n! / (n - r)! ; nCr = n! / [r!(n - r)!].

## 2. Syllogism & Logical Reasoning Tips
- Always draw minimal overlapping Venn diagrams before checking "Definitely True" conclusions.
- For "Either-Or" cases, check complementary pairs (Some + No, All + Some Not).
`
  }
];

export const EXPANDED_MCQS: MCQQuestion[] = [
  {
    id: 'mcq-deg-1',
    subjectId: 'sub-deg-bca-bsc',
    subjectName: 'BCA / B.Sc CS / MCA: Python, Java & Web Full Stack',
    topic: 'Java OOP',
    category: 'degree',
    question: 'Which feature of Object-Oriented Programming allows a subclass to provide a specific implementation of a method already defined in its superclass?',
    options: ['Method Overloading', 'Method Overriding', 'Encapsulation', 'Static Binding'],
    correctAnswerIndex: 1,
    explanation: 'Method overriding occurs when a child class defines a method with the exact same signature as its parent class, enabling runtime polymorphism.',
    difficulty: 'easy'
  },
  {
    id: 'mcq-deg-2',
    subjectId: 'sub-deg-bcom-bba',
    subjectName: 'B.Com & BBA: Financial Accounting & Business Law',
    topic: 'Accounting Rules',
    category: 'degree',
    question: 'According to the Nominal Account rule in accounting, how are all expenses and losses recorded?',
    options: ['Credited', 'Debited', 'Added to Capital', 'Ignored until year-end'],
    correctAnswerIndex: 1,
    explanation: 'The Nominal Account golden rule states: Debit all expenses and losses, Credit all incomes and gains.',
    difficulty: 'easy'
  },
  {
    id: 'mcq-deg-3',
    subjectId: 'sub-deg-competitive',
    subjectName: 'Competitive Exams Vault: JEE, NEET, GATE & Aptitude',
    topic: 'Aptitude',
    category: 'degree',
    question: 'A car travels from A to B at 40 km/h and returns from B to A at 60 km/h. What is the average speed for the entire round trip?',
    options: ['50 km/h', '48 km/h', '52 km/h', '45 km/h'],
    correctAnswerIndex: 1,
    explanation: 'Average speed for equal distances = 2xy / (x + y) = (2 * 40 * 60) / (40 + 60) = 4800 / 100 = 48 km/h.',
    difficulty: 'medium'
  }
];
