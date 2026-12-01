import React, { useState } from 'react';
import {
  Building2,
  BookOpen,
  Briefcase,
  Code,
  Pill,
  Cpu,
  Award,
  FileDown,
  Search,
  Sparkles
} from 'lucide-react';
import { StudyMaterial, Subject } from '../../types';
import { downloadMaterialPDF } from '../../services/pdfGenerator';

interface CollegeHubProps {
  materials: StudyMaterial[];
  subjects: Subject[];
  onOpenMaterial: (material: StudyMaterial) => void;
  onAskAIAboutTopic: (topic: string) => void;
}

const COLLEGE_STREAMS = [
  { id: 'All', label: 'All Colleges & PG', icon: Building2 },
  { id: 'B.Com / BBA', label: 'B.Com / BBA / MBA', icon: Briefcase },
  { id: 'BCA / B.Sc', label: 'BCA / B.Sc / MCA', icon: Code },
  { id: 'Pharmacy', label: 'B.Pharm / D.Pharm', icon: Pill },
  { id: 'Polytechnic', label: 'Polytechnic Diploma', icon: Cpu },
  { id: 'Competitive', label: 'JEE / NEET / GATE', icon: Award },
];

export const CollegeHub: React.FC<CollegeHubProps> = ({
  materials,
  subjects,
  onOpenMaterial,
  onAskAIAboutTopic
}) => {
  const [selectedStream, setSelectedStream] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const collegeSubjects = subjects.filter(s => s.category === 'degree');
  const collegeMaterials = materials.filter(m => m.category === 'degree');

  const filteredMaterials = collegeMaterials.filter(m => {
    const matchStream =
      selectedStream === 'All' ||
      m.course.toLowerCase().includes(selectedStream.toLowerCase()) ||
      (m.branchOrStream && m.branchOrStream.toLowerCase().includes(selectedStream.toLowerCase())) ||
      (selectedStream === 'B.Com / BBA' && (m.title.includes('B.Com') || m.title.includes('BBA'))) ||
      (selectedStream === 'BCA / B.Sc' && (m.title.includes('BCA') || m.title.includes('B.Sc'))) ||
      (selectedStream === 'Pharmacy' && m.title.includes('Pharm')) ||
      (selectedStream === 'Polytechnic' && m.title.includes('Polytechnic')) ||
      (selectedStream === 'Competitive' && m.title.includes('Competitive'));

    const matchSearch =
      !searchQuery ||
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchStream && matchSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-violet-700 via-indigo-700 to-cyan-700 text-white p-6 sm:p-8 overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>Degree, Polytechnic, Pharmacy &amp; PG Colleges Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Every College Course &amp; Competitive Vault
          </h1>
          <p className="text-sm text-indigo-100 mt-2">
            Downloadable PDF notes for B.Com, BBA, BCA, B.Sc, MCA, MBA, B.Pharm, Polytechnic Diploma, plus JEE, NEET, GATE &amp; Campus Placements.
          </p>

          {/* Stream Pills */}
          <div className="flex flex-wrap gap-2 mt-4">
            {COLLEGE_STREAMS.map((stream) => (
              <button
                key={stream.id}
                onClick={() => setSelectedStream(stream.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  selectedStream === stream.id
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'bg-white/20 hover:bg-white/30 text-white'
                }`}
              >
                {stream.label}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex-col items-center">
          <Award className="w-12 h-12 text-amber-300" />
          <span className="text-xs font-bold mt-2">All Colleges PDF</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search B.Com, BCA, Pharmacy, Polytechnic, JEE/GATE PDFs..."
          className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      {/* Core College Courses */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" />
          <span>Degree, Polytechnic &amp; PG Courses ({collegeSubjects.length})</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {collegeSubjects.map((sub) => (
            <div
              key={sub.id}
              onClick={() => onAskAIAboutTopic(sub.name)}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-indigo-400 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-mono font-semibold text-indigo-600">{sub.code}</span>
                <span className="text-slate-400">{sub.semesterOrClass}</span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                {sub.name}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                {sub.description}
              </p>
              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between text-[11px]">
                <span className="text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-500" /> Ask AI Tutor
                </span>
                <span className="font-bold text-indigo-600">{sub.totalMaterials} PDFs</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Downloadable PDF Notes Grid */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
          College PDF Notes &amp; Handbooks ({filteredMaterials.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMaterials.map((mat) => (
            <div
              key={mat.id}
              onClick={() => onOpenMaterial(mat)}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md hover:border-indigo-400 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900">
                    {mat.course}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadMaterialPDF(mat);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 text-[11px] font-bold transition-colors"
                    title="Download Real PDF"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
                <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                  {mat.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {mat.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="truncate max-w-[200px]">{mat.authorOrSource}</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold group-hover:translate-x-0.5 transition-transform">
                  Open PDF Viewer →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
