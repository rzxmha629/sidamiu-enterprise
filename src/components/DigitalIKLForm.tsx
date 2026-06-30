import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  FileCheck2, 
  MapPin, 
  Navigation, 
  Camera, 
  Award, 
  AlertCircle, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  HelpCircle,
  Database,
  ArrowRight,
  Info,
  PenTool
} from 'lucide-react';
import { Depot, IKLQuestion, SectionType, IKLAnswer, DepotStatus } from '../types';
import { MOCK_QUESTIONS } from '../data/mockData';

interface DigitalIKLFormProps {
  depots: Depot[];
  onAddInspection: (inspection: any) => void;
  language: 'id' | 'en';
  activeOfficerId: string;
  activeOfficerName: string;
  preselectedDepotId?: string;
  onNavigateToView: (view: string) => void;
}

export default function DigitalIKLForm({
  depots,
  onAddInspection,
  language,
  activeOfficerId,
  activeOfficerName,
  preselectedDepotId,
  onNavigateToView
}: DigitalIKLFormProps) {
  const isId = language === 'id';

  // State
  const [selectedDepotId, setSelectedDepotId] = useState(preselectedDepotId || (depots[0]?.id || ''));
  const [activeTab, setActiveTab] = useState<SectionType>('A');
  const [answers, setAnswers] = useState<Record<string, IKLAnswer>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [images, setImages] = useState<Record<string, string>>({});
  const [officerSignature, setOfficerSignature] = useState('');
  const [ownerSignature, setOwnerSignature] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [gpsCoords, setGpsCoords] = useState({ lat: -7.2692, lng: 112.7681 });

  // Update selected depot if preselected changes
  useEffect(() => {
    if (preselectedDepotId) {
      setSelectedDepotId(preselectedDepotId);
      const dp = depots.find(d => d.id === preselectedDepotId);
      if (dp) {
        setGpsCoords({ lat: dp.latitude, lng: dp.longitude });
      }
    }
  }, [preselectedDepotId, depots]);

  // Handle GPS simulation
  const handleGPSDetect = () => {
    const dp = depots.find(d => d.id === selectedDepotId);
    if (dp) {
      setGpsCoords({ lat: dp.latitude, lng: dp.longitude });
    } else {
      setGpsCoords({ lat: -7.25 + Math.random() * 0.05, lng: 112.75 + Math.random() * 0.05 });
    }
  };

  // Section details
  const SECTIONS: { id: SectionType; label: string; desc: string }[] = [
    { id: 'A', label: isId ? 'A. Lokasi' : 'A. Location', desc: isId ? 'Lingkungan sekitar depot air minum' : 'Refill water depot immediate vicinity' },
    { id: 'B', label: isId ? 'B. Bangunan' : 'B. Building', desc: isId ? 'Konstruksi fisik, ventilasi, dan lantai' : 'Building structure, flooring, & lights' },
    { id: 'C', label: isId ? 'C. Peralatan' : 'C. Equipment', desc: isId ? 'Mikrofilter, lampu UV, pipa food grade' : 'Microfilters, UV sterilizers, food grade steel' },
    { id: 'D', label: isId ? 'D. Air Baku' : 'D. Raw Water', desc: isId ? 'Dokumen pengiriman dan sertifikasi tangki' : 'Logistics sheets and source certifications' },
    { id: 'E', label: isId ? 'E. Pengolahan' : 'E. Treatment', desc: isId ? 'Alur pengisian dan sistem tertutup' : 'Filling bay flow and anti-contamination caps' },
    { id: 'F', label: isId ? 'F. Sanitasi' : 'F. Sanitation', desc: isId ? 'Tempat sampah, wastafel cuci tangan' : 'Trash closed bins, wash sinks' },
    { id: 'G', label: isId ? 'G. Higiene' : 'G. Hygiene', desc: isId ? 'Perilaku dan sertifikat sanitarian operator' : 'Operator hygiene behaviors and training' },
    { id: 'H', label: isId ? 'H. Administrasi' : 'H. Legalities', desc: isId ? 'Pemeriksaan laboratorium berkala dan NIB' : 'Quarterly lab exams and active NIB license' },
  ];

  // Initialize questions
  useEffect(() => {
    const initialAnswers: Record<string, IKLAnswer> = {};
    MOCK_QUESTIONS.forEach(q => {
      initialAnswers[q.id] = { answer: 'yes', notes: '' };
    });
    setAnswers(initialAnswers);
  }, []);

  const handleAnswerChange = (qId: string, answerVal: 'yes' | 'no' | 'na') => {
    setAnswers(prev => ({
      ...prev,
      [qId]: {
        ...prev[qId],
        answer: answerVal
      }
    }));
  };

  const handleNoteChange = (qId: string, text: string) => {
    setNotes(prev => ({
      ...prev,
      [qId]: text
    }));
  };

  // Real-time automatic scoring calculations
  const calculateScore = () => {
    let totalMaxPossible = 0;
    let actualScore = 0;

    MOCK_QUESTIONS.forEach(q => {
      const ansObj = answers[q.id];
      if (!ansObj) return;

      if (ansObj.answer !== 'na') {
        totalMaxPossible += q.weight;
        if (ansObj.answer === 'yes') {
          actualScore += q.weight;
        }
      }
    });

    const percentage = totalMaxPossible > 0 ? (actualScore / totalMaxPossible) * 100 : 100;
    
    let status: DepotStatus = 'sehat';
    if (percentage < 60) status = 'tidak_sehat';
    else if (percentage < 80) status = 'perlu_pembinaan';

    return {
      score: actualScore,
      percentage: Math.round(percentage * 10) / 10,
      status
    };
  };

  const { score, percentage, status } = calculateScore();

  // Automatic advisory guidelines generator based on negative responses
  const getAutoRecommendations = () => {
    const list: string[] = [];
    MOCK_QUESTIONS.forEach(q => {
      const ansObj = answers[q.id];
      if (ansObj && ansObj.answer === 'no') {
        if (q.id === 'A1') list.push(isId ? 'Pindahkan tempat sampah atau kelola selokan agar bebas dari jarak terdekat depot.' : 'Relocate outside garbage bins and clean immediate drainage canals.');
        if (q.id === 'A2') list.push(isId ? 'Tinggikan teras depan depot atau pasang proteksi pencegah genangan air debu.' : 'Increase front step height to prevent incoming street dust.');
        if (q.id === 'B2') list.push(isId ? 'Bersihkan lumut secara berkala dan ratakan ubin lantai yang berlubang.' : 'Scrub floors to remove algae and level broken tiling.');
        if (q.id === 'B3') list.push(isId ? 'Bersihkan debu dan sarang laba-laba di sela langit-langit depot.' : 'Clear spider webs and dust on ceiling sections.');
        if (q.id === 'C2') list.push(isId ? 'Ganti sikat pembersih galon yang telah usang dengan sikat baru.' : 'Replace worn brush attachments in the washing tray.');
        if (q.id === 'C3') list.push(isId ? 'Lakukan penggantian catridge mikrofilter secara berkala (maksimal 3 bulan sekali).' : 'Replace microfilter cartridges at least once every three months.');
        if (q.id === 'C4') list.push(isId ? 'GANTI SEGERA lampu sterilisasi ultraviolet yang mati/redup.' : 'Replace defective UV tubes or ozone valves immediately.');
        if (q.id === 'D1') list.push(isId ? 'Gunakan hanya air baku dari tangki prigen yang bersertifikat resmi.' : 'Procure water strictly from official, certified spring providers.');
        if (q.id === 'E2') list.push(isId ? 'Pasang pintu kaca akrilik otomatis pada bilik pengisian galon.' : 'Install automatic acrylic glass doors on the filling cabinet.');
        if (q.id === 'F1') list.push(isId ? 'Pasang tempat sampah tertutup yang dilapisi kantong plastik hitam di dalam depot.' : 'Add a closed trash bin lined with disposable bags in the room.');
        if (q.id === 'F2') list.push(isId ? 'Perbaiki fasilitas cuci tangan operator lengkap dengan sabun dan air mengalir.' : 'Repair employee wash basins and ensure soaps are available.');
        if (q.id === 'G2') list.push(isId ? 'Tegur keras karyawan agar dilarang merokok atau makan selama melayani pengisian.' : 'Enforce strict rules prohibiting eating/smoking inside the filling bay.');
        if (q.id === 'G3') list.push(isId ? 'Daftarkan operator depot untuk mengikuti pembekalan sertifikat higiene saniter dinkes.' : 'Register operators for Sanitarian Hygiene training with the city Health office.');
        if (q.id === 'H2') list.push(isId ? 'Kirim sampel air minum ke laboratorium Dinas Kesehatan untuk pengujian berkala.' : 'Send water samples to accredited laboratories for microbiological evaluation.');
      }
    });
    return list;
  };

  const handleNext = () => {
    const tabsList: SectionType[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const idx = tabsList.indexOf(activeTab);
    if (idx < tabsList.length - 1) {
      setActiveTab(tabsList[idx + 1]);
    }
  };

  const handleBack = () => {
    const tabsList: SectionType[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const idx = tabsList.indexOf(activeTab);
    if (idx > 0) {
      setActiveTab(tabsList[idx - 1]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const depotObj = depots.find(d => d.id === selectedDepotId);
    if (!depotObj) return;

    // Compile answered parameters with custom notes
    const formattedAnswers: Record<string, IKLAnswer> = {};
    MOCK_QUESTIONS.forEach(q => {
      formattedAnswers[q.id] = {
        answer: answers[q.id]?.answer || 'yes',
        notes: notes[q.id] || '',
        image: images[q.id] || ''
      };
    });

    const recommendations = getAutoRecommendations();

    setTimeout(() => {
      onAddInspection({
        depotId: selectedDepotId,
        depotName: depotObj.name,
        officerId: activeOfficerId,
        officerName: activeOfficerName,
        date: new Date().toISOString().split('T')[0],
        score,
        percentage,
        status,
        answers: formattedAnswers,
        recommendations,
        gps: gpsCoords,
        timestamp: new Date().toLocaleString(),
        officerSignature: officerSignature || 'Signature_Digital_Petugas',
        ownerSignature: ownerSignature || 'Signature_Digital_Pemilik'
      });
      setIsSubmitting(false);
      onNavigateToView('dashboard');
    }, 1200);
  };

  const activeQuestions = MOCK_QUESTIONS.filter(q => q.section === activeTab);
  const selectedDepot = depots.find(d => d.id === selectedDepotId) || depots[0];

  return (
    <div id="digital-ikl-form" className="max-w-4xl mx-auto space-y-6 animate-fade-in p-1">
      
      {/* Header section */}
      <div className="flex items-center space-x-3.5 pb-2">
        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <FileCheck2 className="w-5.5 h-5.5" />
        </div>
        <div className="text-left">
          <h1 className="text-xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Formulir Inspeksi Digital IKL' : 'Digital IKL Evaluation Wizard'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Standarisasi penilaian higiene sanitasi sesuai Permenkes RI.' : 'Environmental health compliance checklist following national regulations.'}
          </p>
        </div>
      </div>

      {/* DEPOT SELECTION BLOCK */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 text-left">
          <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Pilih Depot Air Sasaran' : 'Target Water Depot'}</label>
          <div className="relative">
            <select
              value={selectedDepotId}
              onChange={(e) => {
                setSelectedDepotId(e.target.value);
                const dp = depots.find(d => d.id === e.target.value);
                if (dp) setGpsCoords({ lat: dp.latitude, lng: dp.longitude });
              }}
              className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-300 font-bold"
            >
              {depots.map(dp => (
                <option key={dp.id} value={dp.id}>{dp.name} ({dp.district})</option>
              ))}
            </select>
            <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90" />
          </div>
        </div>

        {/* GPS location prefill */}
        <div className="md:col-span-5 text-left">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Koordinat GPS Lokasi Depot' : 'GPS Coordinates'}</span>
          <div className="p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200/50 dark:border-slate-700 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-300">
            <span className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Lat: {gpsCoords.lat.toFixed(5)}, Lng: {gpsCoords.lng.toFixed(5)}</span>
            </span>
            <button 
              type="button" 
              onClick={handleGPSDetect}
              className="text-[10px] bg-white dark:bg-slate-800 hover:bg-blue-50 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded text-blue-700 dark:text-blue-300 font-bold flex items-center space-x-1"
            >
              <Navigation className="w-3 h-3" />
              <span>{isId ? 'Deteksi GPS' : 'Fetch GPS'}</span>
            </button>
          </div>
        </div>

        {/* License code display */}
        <div className="md:col-span-3 text-left">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Kode NIB Legalitas' : 'Business License NIB'}</span>
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-700 px-3.5 py-3 rounded-xl block">
            {selectedDepot?.businessLicense || 'NIB-91200234567'}
          </span>
        </div>
      </div>

      {/* HORIZONTAL SECTION TABS (Stepped Progress) */}
      <div className="overflow-x-auto pb-1 flex bg-white dark:bg-slate-800 p-2 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm scrollbar-none">
        <div className="flex space-x-1.5 min-w-max">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveTab(sec.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-tight transition-all flex flex-col items-start ${
                activeTab === sec.id 
                  ? 'bg-blue-500/10 text-[#0A4DA2] dark:text-blue-300 border border-blue-200 dark:border-blue-900' 
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{sec.label}</span>
              <span className="text-[8px] font-mono font-normal block mt-0.5 max-w-[80px] truncate">{sec.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CORE EVALUATION CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Questions form (Left: 8/12 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden text-left">
          <div className="p-5 border-b border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
            <span className="text-[10px] font-mono text-[#0A4DA2] dark:text-blue-400 font-bold uppercase tracking-wider">
              {SECTIONS.find(s => s.id === activeTab)?.label}
            </span>
            <h3 className="font-sans font-bold text-base text-slate-800 dark:text-white leading-none mt-1">
              {SECTIONS.find(s => s.id === activeTab)?.desc}
            </h3>
          </div>

          <div className="p-5 divide-y divide-slate-150 dark:divide-slate-700">
            {activeQuestions.map((q) => {
              const currentAns = answers[q.id]?.answer || 'yes';
              return (
                <div key={q.id} className="py-5 first:pt-0 last:pb-0 space-y-4">
                  
                  {/* Question and Weight badge */}
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                      <span className="font-mono font-bold text-[#0A4DA2] dark:text-blue-300 pr-1.5">{q.id}.</span>
                      {q.question}
                    </p>
                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-[#0A4DA2] dark:text-blue-300 font-mono text-[9px] font-bold flex-shrink-0">
                      Weight: {q.weight}
                    </span>
                  </div>

                  {/* Radio answers */}
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center space-x-6">
                      <label className="flex items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
                        <input 
                          type="radio" 
                          name={`ans-${q.id}`} 
                          value="yes"
                          checked={currentAns === 'yes'}
                          onChange={() => handleAnswerChange(q.id, 'yes')}
                          className="w-4.5 h-4.5 text-blue-600 border-slate-300 focus:ring-blue-500"
                        />
                        <span>{isId ? 'Ya (Memenuhi)' : 'Yes (Compliant)'}</span>
                      </label>

                      <label className="flex items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
                        <input 
                          type="radio" 
                          name={`ans-${q.id}`} 
                          value="no"
                          checked={currentAns === 'no'}
                          onChange={() => handleAnswerChange(q.id, 'no')}
                          className="w-4.5 h-4.5 text-red-600 border-slate-300 focus:ring-red-500"
                        />
                        <span className={currentAns === 'no' ? 'text-red-500 font-bold' : ''}>
                          {isId ? 'Tidak (Melanggar)' : 'No (Violation)'}
                        </span>
                      </label>

                      <label className="flex items-center space-x-2 text-xs font-semibold text-slate-500 cursor-pointer">
                        <input 
                          type="radio" 
                          name={`ans-${q.id}`} 
                          value="na"
                          checked={currentAns === 'na'}
                          onChange={() => handleAnswerChange(q.id, 'na')}
                          className="w-4.5 h-4.5 text-slate-400 border-slate-300 focus:ring-slate-500"
                        />
                        <span>N/A</span>
                      </label>
                    </div>

                    {/* Image Upload simulation */}
                    <div className="flex items-center space-x-1 ml-auto text-[10px] text-slate-400">
                      <Camera className="w-3.5 h-3.5" />
                      <span>{isId ? 'Lampiran foto ready' : 'Image ready'}</span>
                    </div>
                  </div>

                  {/* Operational Notes field if Violation */}
                  {currentAns === 'no' && (
                    <div className="pt-2 animate-fade-in">
                      <input 
                        type="text"
                        placeholder={isId ? 'Tuliskan rincian ketidaksesuaian operasional lapangan...' : 'Specify operational discrepancy details...'}
                        value={notes[q.id] || ''}
                        onChange={(e) => handleNoteChange(q.id, e.target.value)}
                        className="w-full bg-red-50/20 dark:bg-red-950/5 border border-red-100 dark:border-red-950 px-3 py-2 rounded-xl text-xs text-slate-800 dark:text-slate-100 outline-none placeholder-red-300"
                      />
                    </div>
                  )}

                </div>
              );
            })}
          </div>

          {/* Stepper Navigation buttons */}
          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/10 flex justify-between items-center px-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={activeTab === 'A'}
              className="px-4 py-2 bg-white border border-slate-200 dark:border-slate-700 text-slate-500 disabled:opacity-40 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{isId ? 'Sebelumnya' : 'Back'}</span>
            </button>

            {activeTab !== 'H' ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2 bg-[#0A4DA2] hover:bg-[#1976D2] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5"
              >
                <span>{isId ? 'Selanjutnya' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="text-xs font-bold text-emerald-600 flex items-center space-x-1">
                <CheckCircle2 className="w-4.5 h-4.5" />
                <span>{isId ? 'Formulir Selesai' : 'Form Complete'}</span>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic score calculations (Right: 4/12 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Real-time score calculator panel */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm p-6 text-center space-y-5">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'SKOR PENILAIAN INSTAN' : 'LIVE CALCULATED SCORE'}</span>
            
            {/* Visual Gauge Ring */}
            <div className="relative w-36 h-36 mx-auto">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                <circle 
                  cx="18" 
                  cy="18" 
                  r="15.915" 
                  fill="none" 
                  stroke={status === 'sehat' ? '#16A34A' : status === 'perlu_pembinaan' ? '#F59E0B' : '#DC2626'} 
                  strokeWidth="3.5" 
                  strokeDasharray={`${percentage} ${100 - percentage}`} 
                  className="transition-all duration-500 stroke-linecap-round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-slate-800 dark:text-white">{percentage}%</span>
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wide">Index Score</span>
              </div>
            </div>

            {/* Status indicators */}
            <div className="text-center space-y-1.5">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-tight ${
                status === 'sehat' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' :
                status === 'perlu_pembinaan' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300' :
                'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300'
              }`}>
                {status === 'sehat' ? (isId ? 'Sehat (Laik)' : 'Passed (Healthy)') :
                 status === 'perlu_pembinaan' ? (isId ? 'Perlu Pembinaan' : 'Needs Guidance') :
                 (isId ? 'Tidak Layak Sehat' : 'Unhealthy / Failed')}
              </span>
              <p className="text-[10px] text-slate-400 font-mono">
                {isId ? `Total Nilai: ${score}` : `Accumulated Points: ${score}`}
              </p>
            </div>
          </div>

          {/* Verification signatures & Final submission panel */}
          {activeTab === 'H' && (
            <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm p-6 text-left space-y-5 animate-slide-up">
              <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                <PenTool className="w-4 h-4 text-blue-600" />
                <span>{isId ? 'Tanda Tangan Digital Verifikasi' : 'Officer Sign-Off Seals'}</span>
              </h3>

              <div className="space-y-4">
                {/* Officer sign field */}
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Tanda Tangan Petugas' : 'Sanitarian signature'}</label>
                  <input 
                    type="text" 
                    placeholder={activeOfficerName}
                    value={officerSignature}
                    onChange={(e) => setOfficerSignature(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2 rounded-xl text-xs font-serif text-slate-800 dark:text-white focus:outline-none"
                  />
                  <p className="text-[9px] text-slate-400 font-mono mt-1">{isId ? 'Ketik nama untuk tanda tangan otomatis digital' : 'Type name to generate cursive sign'}</p>
                </div>

                {/* Owner sign field */}
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Tanda Tangan Pemilik Depot' : 'Owner/Representative signature'}</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Joko Susilo"
                    value={ownerSignature}
                    onChange={(e) => setOwnerSignature(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2 rounded-xl text-xs font-serif text-slate-800 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit triggers */}
              <button
                type="button"
                onClick={handleFormSubmit}
                disabled={isSubmitting}
                className="w-full bg-[#0A4DA2] hover:bg-[#1976D2] disabled:opacity-50 text-white py-3 rounded-xl text-xs font-bold tracking-wide shadow-md shadow-blue-900/10 hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>{isSubmitting ? (isId ? 'Menyimpan Hasil...' : 'Saving results...') : (isId ? 'Kirim Penilaian Resmi' : 'Submit Audit Report')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
