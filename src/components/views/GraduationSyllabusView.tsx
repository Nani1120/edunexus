import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  Stethoscope,
  Briefcase,
  Code,
  FlaskConical,
  Scale,
  BookOpen,
  FileDown,
  Sparkles,
  CheckCircle2,
  Layers,
  ChevronRight,
  Search,
  Award
} from 'lucide-react';
import { StudyMaterial, Subject } from '../../types';
import { downloadMaterialPDF, downloadCompiledCoursePDF } from '../../services/pdfGenerator';

interface GraduationSyllabusViewProps {
  materials: StudyMaterial[];
  subjects: Subject[];
  onOpenMaterial: (material: StudyMaterial) => void;
  onAskAIAboutTopic: (topic: string) => void;
  onDownloadRecord: (id: string) => void;
}

interface DegreeProgram {
  id: string;
  name: string;
  subtitle: string;
  duration: string;
  icon: any;
  color: string;
  filterFn: (m: StudyMaterial) => boolean;
  semesters: { sem: string; subjects: string[] }[];
}

const DEGREE_PROGRAMS: DegreeProgram[] = [
  {
    id: 'btech',
    name: 'B.Tech / B.E. Engineering',
    subtitle: 'CSE, AI&DS, IT, ECE, EEE, Mechanical, Civil',
    duration: '4 Years • 8 Semesters',
    icon: GraduationCap,
    color: 'from-blue-600 to-indigo-700',
    filterFn: (m) => m.category === 'btech',
    semesters: [
      { sem: 'Sem 1 & 2 (Common)', subjects: ['Engineering Mathematics I & II', 'C Programming & Problem Solving', 'Engineering Physics & Chemistry', 'Basic Electrical Engineering'] },
      { sem: 'Sem 3 & 4 (Core)', subjects: ['Data Structures & Algorithms', 'Operating Systems', 'Signals & Systems / EDC', 'Thermodynamics / SOM', 'Electrical Machines'] },
      { sem: 'Sem 5 & 6 (Advanced)', subjects: ['DBMS & SQL', 'Computer Networks', 'Machine Learning & Deep Learning', 'Structural Analysis / RCC IS 456', 'Control Systems'] },
      { sem: 'Sem 7 & 8 (Specialization)', subjects: ['Cloud & Distributed Systems', 'VLSI & Embedded Systems', 'Placement DSA & System Design', 'Major Project & Viva'] },
    ]
  },
  {
    id: 'nursing',
    name: 'Nursing (B.Sc / GNM / ANM / M.Sc)',
    subtitle: 'INC & State Health Universities Full Curriculum',
    duration: '2–4 Years • Clinical & Theory',
    icon: Stethoscope,
    color: 'from-rose-600 to-red-700',
    filterFn: (m) => m.category === 'nursing',
    semesters: [
      { sem: '1st Year (Foundation)', subjects: ['Anatomy & Physiology', 'Fundamentals of Nursing (ADPIE)', 'Microbiology & Infection Control', 'Nutrition & Biochemistry'] },
      { sem: '2nd Year (Pathology & Pharm)', subjects: ['Pharmacology & Antidotes', 'Medical-Surgical Nursing I', 'Pathology & Genetics', 'Sociology & Psychology'] },
      { sem: '3rd Year (Clinical Specialties)', subjects: ['Medical-Surgical Nursing II', 'Child Health (Pediatric) Nursing', 'Mental Health (Psychiatric) Nursing', 'Community Health Nursing'] },
      { sem: '4th Year / PG (Midwifery & Research)', subjects: ['OBG & Midwifery (Labor & PPH)', 'Nursing Research & Biostatistics', 'Nursing Management & Leadership', 'NANDA-I Clinical Care Plans'] },
    ]
  },
  {
    id: 'commerce',
    name: 'B.Com / BBA / MBA',
    subtitle: 'Commerce, Accounting, Finance, Tax & Management',
    duration: '3 Years UG / 2 Years PG',
    icon: Briefcase,
    color: 'from-indigo-600 to-violet-700',
    filterFn: (m) => m.category === 'degree' && (m.title.includes('B.Com') || m.title.includes('BBA') || m.title.includes('MBA') || m.tags.includes('BCom')),
    semesters: [
      { sem: 'Year 1 (Foundations)', subjects: ['Financial Accounting', 'Principles of Management (Fayol)', 'Business Economics & Demand', 'Business Organization'] },
      { sem: 'Year 2 (Corporate & Cost)', subjects: ['Corporate Accounting (AS-14)', 'Cost & Management Accounting (BEP/CVP)', 'Organizational Behavior', 'Business Statistics'] },
      { sem: 'Year 3 / PG (Finance & Law)', subjects: ['Income Tax & GST Input Tax Credit', 'Financial Management (NPV/IRR/WACC)', 'Indian Contract Act 1872', 'Marketing Management & Auditing'] },
    ]
  },
  {
    id: 'it_degree',
    name: 'BCA / B.Sc CS / MCA',
    subtitle: 'Java, Python, Full-Stack Web, SQL, Testing & Cloud',
    duration: '3 Years UG / 2 Years PG',
    icon: Code,
    color: 'from-violet-600 to-purple-700',
    filterFn: (m) => m.category === 'degree' && (m.title.includes('BCA') || m.title.includes('MCA') || m.title.includes('Competitive')),
    semesters: [
      { sem: 'Sem 1 & 2', subjects: ['Programming in C & Python', 'Digital Computer Fundamentals', 'Discrete Mathematics', 'Web Basics (HTML5 / CSS3)'] },
      { sem: 'Sem 3 & 4', subjects: ['Core Java & OOP / Multithreading', 'Data Structures & DBMS (SQL Joins)', 'Operating Systems & Linux', 'Software Engineering & SDLC'] },
      { sem: 'Sem 5 & 6 / MCA', subjects: ['React, Node.js & REST APIs', 'Python Data Science (NumPy/Pandas)', 'Cloud Computing (IaaS/PaaS/Docker)', 'Aptitude & Placement Prep'] },
    ]
  },
  {
    id: 'bsc_science',
    name: 'B.Sc (Maths, Physics, Chem, Biotech)',
    subtitle: 'Pure & Applied Sciences Full University Syllabus',
    duration: '3 Years • 6 Semesters',
    icon: FlaskConical,
    color: 'from-emerald-600 to-teal-700',
    filterFn: (m) => m.category === 'degree' && (m.title.includes('B.Sc Science') || m.title.includes('Competitive')),
    semesters: [
      { sem: 'Year 1 (Core Basics)', subjects: ['Differential Equations & Matrices', 'Mechanics, Waves & Oscillations', 'Atomic Structure & Chemical Bonding', 'Cell Biology & Biochemistry'] },
      { sem: 'Year 2 (Intermediate Theory)', subjects: ['Real Analysis & Group Theory', 'Wave Optics & Thermodynamics', 'Coordination Chemistry (CFT)', 'Genetics & Microbiology'] },
      { sem: 'Year 3 (Advanced Sciences)', subjects: ['Linear Algebra & Complex Analysis', 'Quantum Mechanics & Solid State', 'IR & 1H NMR Spectroscopy', 'Molecular Biology, PCR & Biotech'] },
    ]
  },
  {
    id: 'prof_law_pharm_poly',
    name: 'B.Pharm / Polytechnic / BA LLB',
    subtitle: 'PCI Pharmacy, SBTET Diploma & Constitutional Law',
    duration: '3–5 Years Professional',
    icon: Scale,
    color: 'from-amber-600 to-rose-700',
    filterFn: (m) => m.category === 'degree' && (m.title.includes('Pharm') || m.title.includes('Polytechnic') || m.title.includes('LLB')),
    semesters: [
      { sem: 'B.Pharm / D.Pharm (PCI)', subjects: ['Pharmaceutics & Sterile Parenterals', 'Biopharmaceutics & Pharmacokinetics', 'Medicinal Chemistry & SAR', 'Pharmacognosy & Alkaloids'] },
      { sem: 'Polytechnic Diploma (SBTET)', subjects: ['Applied Mechanics & Lami’s Theorem', 'Strength of Materials & Workshop', 'Digital Electronics & K-Maps', '8051 Microcontroller & Embedded'] },
      { sem: 'BA / LLB Law', subjects: ['Constitutional Law (Art 12–368 & Writs)', 'Basic Structure Doctrine', 'Law of Torts (Strict/Absolute Liability)', 'Indian Contract Act & Criminal Law'] },
    ]
  }
];

export const GraduationSyllabusView: React.FC<GraduationSyllabusViewProps> = ({
  materials,
  subjects,
  onOpenMaterial,
  onAskAIAboutTopic,
  onDownloadRecord
}) => {
  const [selectedProgramId, setSelectedProgramId] = useState<string>('btech');
  const [searchTerm, setSearchTerm] = useState('');

  const activeProgram = DEGREE_PROGRAMS.find(p => p.id === selectedProgramId) || DEGREE_PROGRAMS[0];

  const programMaterials = useMemo(() => {
    const base = materials.filter(activeProgram.filterFn);
    if (!searchTerm.trim()) return base;
    const q = searchTerm.toLowerCase();
    return base.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      (m.contentBody && m.contentBody.toLowerCase().includes(q)) ||
      m.tags.some(t => t.toLowerCase().includes(q))
    );
  }, [materials, activeProgram, searchTerm]);

  const handleDownloadFullMasterPack = () => {
    downloadCompiledCoursePDF(activeProgram.name, programMaterials);
    programMaterials.forEach(m => onDownloadRecord(m.id));
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header Banner */}
      <div className={`relative rounded-3xl bg-gradient-to-r ${activeProgram.color} text-white p-6 sm:p-8 shadow-xl overflow-hidden`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Graduation Full-Syllabus Master Vault</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {activeProgram.name}
            </h1>
            <p className="text-sm text-white/90 mt-1">
              {activeProgram.subtitle} • <span className="font-bold">{activeProgram.duration}</span>
            </p>
          </div>

          <button
            onClick={handleDownloadFullMasterPack}
            disabled={programMaterials.length === 0}
            className="px-5 py-3 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 disabled:opacity-50 font-extrabold text-xs sm:text-sm shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2 shrink-0"
          >
            <FileDown className="w-4 h-4 text-emerald-600" />
            <span>Download Full {activeProgram.name.split(' ')[0]} Master PDF ({programMaterials.length} Modules)</span>
          </button>
        </div>
      </div>

      {/* Program Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {DEGREE_PROGRAMS.map((prog) => {
          const Icon = prog.icon;
          const isSelected = prog.id === selectedProgramId;
          return (
            <button
              key={prog.id}
              onClick={() => setSelectedProgramId(prog.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'border-brand-600 bg-brand-50/80 dark:bg-brand-950/60 ring-2 ring-brand-500/20 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${prog.color} text-white flex items-center justify-center mb-2`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                {prog.name}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                {prog.duration}
              </div>
            </button>
          );
        })}
      </div>

      {/* Semester-by-Semester Complete Syllabus Roadmap */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-brand-600" />
            <span>Complete Semester-Wise Graduation Syllabus Map</span>
          </h2>
          <span className="text-xs text-slate-400">Click any subject to generate deep AI notes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeProgram.semesters.map((semBlock, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">
                {semBlock.sem}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {semBlock.subjects.map((sub, j) => (
                  <button
                    key={j}
                    onClick={() => onAskAIAboutTopic(`Provide complete detailed graduation syllabus notes with formulas, theorems, and 10-mark exam questions for: ${sub} (${activeProgram.name})`)}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-500 text-[11px] font-semibold text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1 group"
                  >
                    <span>{sub}</span>
                    <Sparkles className="w-3 h-3 text-brand-500 opacity-60 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Within Graduation Materials */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-600" />
          <span>Full-Syllabus Multi-Unit Study Notes &amp; PDFs ({programMaterials.length})</span>
        </h3>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter topics, units, formulas..."
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {programMaterials.map((mat) => (
          <div
            key={mat.id}
            onClick={() => onOpenMaterial(mat)}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md hover:border-brand-500 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-900">
                  {mat.course}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {mat.pageCount || 40} Pages
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadMaterialPDF(mat);
                      onDownloadRecord(mat.id);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 text-[11px] font-bold"
                    title="Download Real PDF"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>

              <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-brand-600 transition-colors">
                {mat.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                {mat.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="truncate max-w-[210px]">{mat.boardOrUniversity}</span>
              <span className="text-brand-600 dark:text-brand-400 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Read Full Units</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
