import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  HelpCircle, 
  Info, 
  Award, 
  ArrowRight, 
  ChevronRight, 
  Settings,
  Database,
  Search
} from 'lucide-react';
import { MOCK_QUESTIONS } from '../data/mockData';
import { SectionType } from '../types';

interface QuestionsMasterProps {
  language: 'id' | 'en';
}

export default function QuestionsMaster({ language }: QuestionsMasterProps) {
  const isId = language === 'id';
  const [activeFilterTab, setActiveFilterTab] = useState<SectionType | 'all'>('all');
  const [search, setSearch] = useState('');

  // Sections description mapping
  const getSectionTitle = (sec: SectionType) => {
    switch (sec) {
      case 'A': return isId ? 'Bagian A: Lokasi Depot' : 'Section A: Site Location';
      case 'B': return isId ? 'Bagian B: Konstruksi Bangunan' : 'Section B: Building Integrity';
      case 'C': return isId ? 'Bagian C: Sanitasi Peralatan' : 'Section C: Refill Equipment';
      case 'D': return isId ? 'Bagian D: Penjaminan Air Baku' : 'Section D: Raw Water Logs';
      case 'E': return isId ? 'Bagian E: Sistem Pengolahan' : 'Section E: Water Treatment Flow';
      case 'F': return isId ? 'Bagian F: Higiene Sanitasi Fasilitas' : 'Section F: Sanitation Facilities';
      case 'G': return isId ? 'Bagian G: Higiene Karyawan / Operator' : 'Section G: Employee Hygiene';
      case 'H': return isId ? 'Bagian H: Legalitas & Hasil Lab' : 'Section H: Lab Examinations';
      default: return '';
    }
  };

  // Filter questions
  const filteredQuestions = MOCK_QUESTIONS.filter(q => {
    const matchesTab = activeFilterTab === 'all' || q.section === activeFilterTab;
    const matchesSearch = q.question.toLowerCase().includes(search.toLowerCase()) || q.id.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const sectionTabs: (SectionType | 'all')[] = ['all', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  return (
    <div id="questions-master-sec" className="max-w-4xl mx-auto space-y-6 animate-fade-in p-1 text-left">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Regulasi Standar Instrumen IKL' : 'Active Regulatory Checklist'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Indeks kuesioner resmi Permenkes RI tentang persyaratan higiene sanitasi Depot Air Minum.' : 'Standard environmental compliance questionnaire approved by Ministry of Health.'}
          </p>
        </div>
      </div>

      {/* SEARCH AND SECTION SWITCHER */}
      <div className="bg-white dark:bg-slate-800 p-4.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={isId ? 'Cari berdasarkan ID instrumen atau kriteria pertanyaan...' : 'Search active parameters by keyword...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2.5 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Categories Tab */}
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {sectionTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilterTab(tab)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold tracking-tight transition-all ${
                activeFilterTab === tab 
                  ? 'bg-[#0A4DA2] text-white' 
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-100'
              }`}
            >
              {tab === 'all' ? (isId ? 'Semua Parameter' : 'All') : `${isId ? 'Bagian' : 'Sec'} ${tab}`}
            </button>
          ))}
        </div>
      </div>

      {/* QUESTIONS INDEX ACCORDION/LIST */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => (
          <div 
            key={q.id}
            className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-5 shadow-sm space-y-3"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#0A4DA2] dark:text-blue-400 font-extrabold uppercase">
                  {getSectionTitle(q.section)}
                </span>
                <p className="text-sm font-semibold text-slate-800 dark:text-white leading-relaxed">
                  <span className="font-mono text-slate-400 mr-1.5">{q.id}.</span>
                  {q.question}
                </p>
              </div>

              {/* Weight indicator */}
              <div className="text-right flex-shrink-0">
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[#0A4DA2] dark:text-blue-300 font-mono text-xs font-bold block">
                  W: {q.weight}
                </span>
              </div>
            </div>

            {/* Explanatory guidelines */}
            <div className="p-3 bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-700 rounded-xl flex items-start space-x-2 text-[11px] text-slate-500 leading-relaxed">
              <Info className="w-4.5 h-4.5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-700 dark:text-slate-300 block mb-0.5">
                  {isId ? 'Rujukan & Kriteria Penilaian:' : 'Compliance Standards & Evaluation:'}
                </span>
                <span>
                  {q.id === 'A1' ? (isId ? 'Harus berjarak minimal 20 meter dari TPA, septictank atau kandang ternak terbuka.' : 'Must maintain a buffer zone of at least 20m away from open waste heaps.') :
                   q.id === 'B2' ? (isId ? 'Ubin harus kedap air, rata, tidak berpori, dan mudah dibilas secara berkala.' : 'Must possess watertight, even surfaces designed for easy washing.') :
                   q.id === 'C3' ? (isId ? 'Filter cartridge harus diganti berkala. Lampu ultraviolet harus menyala optimal.' : 'Change filter nodes quarterly and verify absolute UV radiation levels.') :
                   q.id === 'D1' ? (isId ? 'Harus memiliki bukti lembar DO pengiriman tangki air yang terakreditasi resmi.' : 'DO shipment logs must be logged from state-authorized spring supplies.') :
                   q.id === 'G2' ? (isId ? 'Karyawan dilarang merokok, makan, meludah, atau bersin di dekat bilik pengisian.' : 'Smoking, eating, or coughing within the active filling cabinet is forbidden.') :
                   (isId ? 'Lakukan penilaian ketat sesuai kelayakan fisik sarana air minum.' : 'Conduct sanitary assessment aligned with the structural layout.')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
