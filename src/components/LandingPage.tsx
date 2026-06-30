import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Map, 
  QrCode, 
  Activity, 
  CheckCircle2, 
  FileSpreadsheet, 
  FileDown, 
  TrendingUp, 
  Clock, 
  Search, 
  FileText, 
  UserCheck, 
  Droplet, 
  Users, 
  Database, 
  AlertTriangle, 
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import WaterDrop3D from './3DWaterDrop';
import { Role } from '../types';

interface LandingPageProps {
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
  onNavigate: (view: 'landing' | 'login' | 'dashboard' | 'qr-view') => void;
  onQuickRoleLogin: (role: Role) => void;
}

export default function LandingPage({ language, setLanguage, onNavigate, onQuickRoleLogin }: LandingPageProps) {
  // Simple check for Indonesian
  const isId = language === 'id';

  // Feature cards data
  const features = [
    { 
      id: 'f1', 
      title: isId ? 'Dashboard Monitoring' : 'Monitoring Dashboard', 
      desc: isId ? 'Analisis visual komprehensif perkembangan higienitas depot di wilayah administratif.' : 'Comprehensive visual analysis of water depot hygiene across administrative areas.', 
      icon: TrendingUp, 
      color: 'from-blue-500 to-indigo-600' 
    },
    { 
      id: 'f2', 
      title: isId ? 'Digital IKL' : 'Digital IKL Form', 
      desc: isId ? 'Pencatatan pemeriksaan lapangan secara langsung menggunakan form elektronik terstandar.' : 'Direct on-site inspection logging using standard, step-by-step electronic forms.', 
      icon: FileText, 
      color: 'from-cyan-500 to-blue-600' 
    },
    { 
      id: 'f3', 
      title: isId ? 'GIS Mapping' : 'GIS Mapping', 
      desc: isId ? 'Pemetaan geospasial real-time status kelayakan depot dengan penanda kluster interaktif.' : 'Real-time geospatial mapping of depot eligibility with interactive cluster markers.', 
      icon: Map, 
      color: 'from-blue-600 to-sky-500' 
    },
    { 
      id: 'f4', 
      title: isId ? 'QR Code Depot' : 'Depot QR Code', 
      desc: isId ? 'Identitas digital unik per depot untuk akses publik transparansi skor kelayakan.' : 'Unique digital identity per depot for easy public access to official inspection results.', 
      icon: QrCode, 
      color: 'from-teal-500 to-emerald-600' 
    },
    { 
      id: 'f5', 
      title: isId ? 'Real-time Monitoring' : 'Real-time Monitoring', 
      desc: isId ? 'Notifikasi dan rekap data instan setelah petugas melakukan inspeksi di lapangan.' : 'Instant notifications and automated data sync the second an officer submits an inspection.', 
      icon: Activity, 
      color: 'from-sky-500 to-indigo-500' 
    },
    { 
      id: 'f6', 
      title: isId ? 'Penilaian Otomatis' : 'Automatic Scoring', 
      desc: isId ? 'Kalkulasi persentase dan penentuan kelayakan (Sehat/Tidak Sehat) secara otomatis.' : 'Automatic weight calculation and health status assignment using official standards.', 
      icon: CheckCircle2, 
      color: 'from-emerald-500 to-teal-600' 
    },
    { 
      id: 'f7', 
      title: isId ? 'Riwayat Inspeksi' : 'Inspection History', 
      desc: isId ? 'Arsip digital seluruh laporan kesehatan lingkungan dari tahun ke tahun.' : 'Secure historical archives of environmental hygiene reports across months and years.', 
      icon: Clock, 
      color: 'from-blue-700 to-cyan-600' 
    },
    { 
      id: 'f8', 
      title: isId ? 'Ekspor PDF' : 'Export PDF Reports', 
      desc: isId ? 'Unduh sertifikat kelayakan dan ringkasan inspeksi dalam format PDF siap cetak.' : 'Download elegant, print-ready digital health certificates and report summaries in PDF format.', 
      icon: FileDown, 
      color: 'from-indigo-600 to-purple-600' 
    },
    { 
      id: 'f9', 
      title: isId ? 'Ekspor Excel' : 'Export Excel Summaries', 
      desc: isId ? 'Rekapitulasi data depot, sebaran kecamatan, dan riwayat untuk keperluan audit.' : 'Export structured sheets of depots, scores, and officer history for regional analysis.', 
      icon: FileSpreadsheet, 
      color: 'from-green-600 to-emerald-500' 
    },
    { 
      id: 'fa', 
      title: isId ? 'Statistik Detil' : 'Advanced Statistics', 
      desc: isId ? 'Visualisasi data grafik garis, radar kelayakan, dan performa petugas Dinas.' : 'Visualized line charts, radar charts, performance ratings, and monthly comparisons.', 
      icon: Database, 
      color: 'from-blue-600 to-blue-800' 
    },
    { 
      id: 'fb', 
      title: isId ? 'Audit Trail' : 'Activity Audit Trail', 
      desc: isId ? 'Pencatatan aktivitas login, penambahan data, dan ekspor demi keamanan data.' : 'Secure, unalterable logger tracing logins, data manipulations, and administrative exports.', 
      icon: Shield, 
      color: 'from-slate-700 to-slate-900' 
    },
    { 
      id: 'fc', 
      title: isId ? 'Notifikasi Instan' : 'WhatsApp/Email System', 
      desc: isId ? 'Sistem pengiriman rekomendasi kesehatan langsung kepada pemilik depot.' : 'Automatic delivery of environmental guidelines and results direct to owners.', 
      icon: Users, 
      color: 'from-sky-600 to-indigo-700' 
    },
  ];

  // Workflow timeline steps
  const steps = [
    {
      role: 'Admin',
      title: isId ? 'Konfigurasi Sistem' : 'System Setup',
      desc: isId ? 'Mendaftarkan depot, mengatur formulir IKL, dan menugaskan petugas sanitarian.' : 'Registers water depots, manages question weights, and assigns district officers.'
    },
    {
      role: 'Officer',
      title: isId ? 'Inspeksi Lapangan' : 'Field Inspection',
      desc: isId ? 'Petugas sanitarian mengunjungi depot dan mengisi IKL form digital secara real-time.' : 'Sanitarian officer visits depot, logs coordinates, and reviews sanitary parameters.'
    },
    {
      role: 'Inspection',
      title: isId ? 'Verifikasi Fisik' : 'Physical Verification',
      desc: isId ? 'Pengambilan bukti foto, penilaian sarana air, bangunan, higienitas karyawan.' : 'Records geo-tagged photos, verifies raw water logistics, filters, and employee hygiene.'
    },
    {
      role: 'Scoring',
      title: isId ? 'Kalkulasi Cerdas' : 'Smart Scoring',
      desc: isId ? 'Sistem menghitung otomatis skor kelayakan untuk menerbitkan rekomendasi klinis.' : 'The engine calculates the compliance index, generating structured corrective actions.'
    },
    {
      role: 'Dashboard',
      title: isId ? 'Sinkronisasi Real-time' : 'Real-time Sync',
      desc: isId ? 'Peta GIS Dinas Kesehatan ter-update seketika dengan status kelayakan depot terbaru.' : 'Health Department GIS map and regional indicators update with visual color markers.'
    },
    {
      role: 'Owner',
      title: isId ? 'Sertifikat Kelayakan' : 'SaaS Certification',
      desc: isId ? 'Pemilik memonitor hasil uji, mengunduh sertifikat IKL resmi, dan berbenah mandiri.' : 'Owner views reports, implements advice, and prints certified health stickers.'
    }
  ];

  const handleScrollToAbout = () => {
    document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="landing-page" className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Premium Glass Header Navigation */}
      <nav id="landing-nav" className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0A4DA2] via-[#1976D2] to-[#00C6FF] flex items-center justify-center shadow-lg shadow-blue-500/10">
              <Droplet className="w-5.5 h-5.5 text-white animate-pulse" />
            </div>
            <div>
              <span className="font-sans font-bold text-xl tracking-tight text-slate-900">SIDAMIU</span>
              <p className="text-[9px] font-mono tracking-wider text-slate-500 uppercase -mt-1 hidden sm:block">Depot Air Minum Digital</p>
            </div>
          </div>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center space-x-8 font-sans text-sm font-medium text-slate-600">
            <a href="#about-section" className="hover:text-blue-600 transition-colors">
              {isId ? 'Tentang' : 'About'}
            </a>
            <a href="#features-section" className="hover:text-blue-600 transition-colors">
              {isId ? 'Fitur' : 'Features'}
            </a>
            <a href="#stats-section" className="hover:text-blue-600 transition-colors">
              {isId ? 'Statistik' : 'Statistics'}
            </a>
            <a href="#workflow-section" className="hover:text-blue-600 transition-colors">
              {isId ? 'Alur Kerja' : 'Workflow'}
            </a>
          </div>

          {/* Localization and Entry Buttons */}
          <div className="flex items-center space-x-4">
            
            {/* Language Switcher */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200 text-xs font-semibold">
              <button 
                onClick={() => setLanguage('id')}
                className={`px-2.5 py-1 rounded-md transition-all ${isId ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                ID
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-md transition-all ${!isId ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                EN
              </button>
            </div>

            {/* Login and Dash entry buttons */}
            <button 
              onClick={() => onNavigate('login')}
              className="hidden sm:inline-flex items-center text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
            >
              {isId ? 'Masuk' : 'Sign In'}
            </button>
            <button 
              onClick={() => onNavigate('login')}
              className="bg-[#0A4DA2] hover:bg-[#1976D2] text-white px-5 py-2 rounded-xl text-sm font-medium tracking-tight shadow-md shadow-blue-900/10 hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <span>{isId ? 'Buka Dasbor' : 'Open Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* SECTION 1: Full Screen Hero Section */}
      <section id="hero-section" className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden flex items-center bg-radial from-slate-100 via-slate-50 to-white pt-10 pb-20">
        
        {/* Animated Background Gradients & Mesh */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-1/5 left-10 w-80 h-80 bg-cyan-100/40 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-8">
              
              {/* Badge */}
              <div className="inline-flex self-start items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 text-[#0A4DA2] font-mono text-xs font-semibold tracking-wide uppercase">
                <Shield className="w-3.5 h-3.5" />
                <span>{isId ? 'Sertifikasi & Pemantauan Digital IKL' : 'Digital IKL Monitoring & Certification'}</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-slate-900 leading-tight">
                {isId ? 'Transformasi Digital' : 'Digital Transformation'}{' '}
                <span className="bg-gradient-to-r from-[#0A4DA2] via-[#1976D2] to-[#00C6FF] bg-clip-text text-transparent">
                  {isId ? 'Pengawasan Higienitas' : 'Water Depot'}
                </span>{' '}
                {isId ? 'Air Minum Depot' : 'Hygiene Tracking'}
              </h1>

              {/* Subheadline */}
              <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                {isId 
                  ? 'SIDAMIU (Sistem Informasi Depot Air Minum Isi Ulang) menghadirkan monitoring Inspeksi Kesehatan Lingkungan (IKL) secara real-time dan terintegrasi untuk menjamin air minum yang dikonsumsi masyarakat sehat, higienis, dan terpercaya.' 
                  : 'SIDAMIU provides real-time and integrated Environmental Health Inspection (IKL) tools to guarantee that refill drinking water consumed by communities is perfectly healthy, hygienic, and compliant.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button 
                  onClick={() => onNavigate('login')}
                  className="bg-[#0A4DA2] hover:bg-[#1976D2] text-white px-8 py-4 rounded-xl text-base font-semibold tracking-tight shadow-xl shadow-blue-900/15 hover:shadow-2xl transition-all flex items-center justify-center space-x-2"
                >
                  <span>{isId ? 'Masuk Dasbor' : 'Enter Dashboard'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleScrollToAbout}
                  className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/80 px-8 py-4 rounded-xl text-base font-medium tracking-tight shadow-sm hover:shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  <span>{isId ? 'Pelajari Lebih Lanjut' : 'Learn More'}</span>
                </button>
              </div>

              {/* Quick Demo Access Bar (Stripe/Linear style) */}
              <div className="pt-6 border-t border-slate-200/80">
                <p className="text-xs font-mono tracking-wider text-slate-400 uppercase mb-3">
                  {isId ? 'Uji Coba Cepat Peran (Demo Mode)' : 'Quick-switch Demo Roles'}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => onQuickRoleLogin('admin')}
                    className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-[#0A4DA2] hover:border-blue-300 transition-all flex items-center space-x-1.5 shadow-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    <span>Dinas Admin</span>
                  </button>
                  <button 
                    onClick={() => onQuickRoleLogin('petugas')}
                    className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-cyan-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-cyan-700 hover:border-cyan-300 transition-all flex items-center space-x-1.5 shadow-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-cyan-500" />
                    <span>Petugas (Budi)</span>
                  </button>
                  <button 
                    onClick={() => onQuickRoleLogin('pemilik')}
                    className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-emerald-700 hover:border-emerald-300 transition-all flex items-center space-x-1.5 shadow-sm"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Pemilik Depot</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Hero Interactive 3D Water Drop */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <WaterDrop3D />
            </div>

          </div>
        </div>

        {/* Mouse Scroll Animation indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center space-y-2 text-slate-400 pointer-events-none">
          <span className="text-[10px] font-mono tracking-widest uppercase">{isId ? 'GULIR KE BAWAH' : 'SCROLL DOWN'}</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-slate-300 flex justify-center p-1.5"
          >
            <div className="w-1.5 h-2 rounded-full bg-slate-400" />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: About SIDAMIU */}
      <section id="about-section" className="py-24 bg-white border-y border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Animated illustration (Left Column) */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full max-w-[420px] mx-auto">
                {/* Visual Glassmorphic App Window Container */}
                <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xl p-6 relative overflow-hidden select-none">
                  
                  {/* Fake app mac header */}
                  <div className="flex items-center space-x-2 border-b border-slate-100 pb-4 mb-4">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="text-xs font-mono text-slate-400 pl-4">sidamiu_inspector_v2.exe</span>
                  </div>

                  {/* Inside card UI simulation */}
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100/60 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                          <Activity className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">IKL Score Calculator</p>
                          <p className="text-[10px] font-mono text-slate-500">Auto-scoring active</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-blue-700 bg-blue-100/50 px-2 py-1 rounded">94.8%</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl border border-slate-150 bg-slate-50 flex flex-col justify-between h-20">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{isId ? 'Suhu Air' : 'Water Temp'}</span>
                        <p className="text-lg font-bold text-slate-800">24.2 °C</p>
                      </div>
                      <div className="p-3 rounded-xl border border-slate-150 bg-slate-50 flex flex-col justify-between h-20">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">pH Level</span>
                        <p className="text-lg font-bold text-emerald-600 flex items-center space-x-1">
                          <span>7.2</span>
                          <span className="text-[10px] text-emerald-500">({isId ? 'Netral' : 'Neutral'})</span>
                        </p>
                      </div>
                    </div>

                    {/* Fake micro list */}
                    <div className="p-3 rounded-xl border border-dashed border-slate-200 space-y-2">
                      <div className="flex items-center space-x-2 text-[11px] text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>{isId ? 'Sinar UV menyala & bekerja penuh' : 'UV lamp active & working'}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[11px] text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>{isId ? 'Pipa & Tandon Food Grade (SUS304)' : 'Tanks & pipes Food Grade'}</span>
                      </div>
                    </div>

                    {/* Status badge */}
                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-xs text-slate-400 font-mono">Dinas Kesehatan</span>
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold tracking-wider uppercase">
                        {isId ? 'DEPOT SEHAT (LAYAK)' : 'HEALTHY DEPOT'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Decorative floating components behind and around */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/10 rounded-full blur-xl -z-10 animate-pulse" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-cyan-400/5 rounded-full blur-2xl -z-10" />
              </div>
            </div>

            {/* About text description (Right Column) */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-xs font-mono tracking-wider text-blue-600 uppercase font-bold">
                {isId ? 'PENGANTAR SISTEM' : 'SYSTEM OVERVIEW'}
              </h2>
              <h3 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 tracking-tight leading-tight">
                {isId 
                  ? 'Menjaga Kualitas Konsumsi Air Refill Melalui Sistem Terpadu' 
                  : 'Safeguarding Refill Water Quality via a Standardized Digital Network'}
              </h3>
              <p className="text-slate-600 leading-relaxed text-base">
                {isId 
                  ? 'Keberadaan Depot Air Minum Isi Ulang (DAMIU) sangat vital bagi kebutuhan harian masyarakat. Namun, tanpa pengawasan berkala, potensi cemaran bakteriologi dapat membahayakan kesehatan. SIDAMIU hadir sebagai sistem informasi satu pintu yang menghubungkan Dinas Kesehatan, Petugas Sanitarian di lapangan, dan Pemilik Depot.'
                  : 'Refill drinking water depots are essential for the daily hydration of millions. However, without constant regulatory monitoring, sanitary issues can jeopardize public health. SIDAMIU acts as a single-source cloud registry connecting the regional Health Ministry, sanitary field officers, and depot operators.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{isId ? 'Penjaminan Mutu Air' : 'Quality Assurance'}</h4>
                    <p className="text-xs text-slate-500">{isId ? 'Setiap depot terdaftar diwajibkan melakukan IKL berkala.' : 'Every registered depot undergoes recurring health audit logs.'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                    <Map className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{isId ? 'Transparansi Wilayah' : 'Regional Transparency'}</h4>
                    <p className="text-xs text-slate-500">{isId ? 'Peta GIS memetakan kelayakan depot per kecamatan secara instan.' : 'GIS maps trace depot ratings across subdivisions instantly.'}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Key Features (The 12 SaaS Premium Feature Cards) */}
      <section id="features-section" className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-mono tracking-wider text-blue-600 uppercase font-bold">
              {isId ? 'FITUR UTAMA' : 'KEY PLATFORM CAPABILITIES'}
            </h2>
            <h3 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 tracking-tight">
              {isId ? 'Ekosistem Lengkap Pengawasan Higiene Sanitasi' : 'All-In-One Environmental Sanitary Ecosystem'}
            </h3>
            <p className="text-slate-500">
              {isId 
                ? 'Fitur khusus yang dirancang dengan performa tinggi, memberikan kemudahan pengawasan terstandar Kemenkes RI.' 
                : 'Advanced modules designed with exceptional detail, matching national ministry and smart city requirements.'}
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div 
                  key={f.id} 
                  className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 duration-300 relative overflow-hidden group"
                >
                  {/* Icon with subtle gradient bg */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${f.color} flex items-center justify-center text-white shadow-md mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  
                  {/* Text */}
                  <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {f.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {f.desc}
                  </p>

                  {/* Gradient bottom flare accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 4: Statistics (Counters Grid) */}
      <section id="stats-section" className="py-24 bg-[#0A4DA2] text-white relative overflow-hidden">
        
        {/* Ambient background designs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Stats description text left */}
            <div className="lg:col-span-4 space-y-4 text-left">
              <h2 className="text-xs font-mono tracking-wider text-cyan-300 uppercase font-bold">
                {isId ? 'MONITORING AGREGAT' : 'REAL-TIME METRICS'}
              </h2>
              <h3 className="text-3xl font-sans font-bold tracking-tight">
                {isId ? 'Data Terkini Kota Surabaya' : 'Live Metropolitan Metrics'}
              </h3>
              <p className="text-blue-100/80 text-sm leading-relaxed">
                {isId 
                  ? 'Agregat data depot terdaftar, hasil penilaian inspeksi sanitarian, serta rasio depot laik konsumsi ter-update secara otomatis setiap hari.' 
                  : 'Aggregated values for verified refills, health inspector output, and regional compliance scores. Automatically calculated daily.'}
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-900/40 border border-blue-400/20 text-cyan-200 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>{isId ? 'Sistem Aktif - Real-time' : 'System Live - Real-time'}</span>
                </span>
              </div>
            </div>

            {/* Counter Cards Grid (Right) */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-left hover:bg-white/15 transition-all">
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">186</p>
                <p className="text-xs font-mono text-cyan-200 uppercase tracking-wider mt-1">{isId ? 'Total Depot' : 'Total Depots'}</p>
                <p className="text-[10px] text-blue-100/60 mt-2">{isId ? 'Terdaftar resmi' : 'Registered officially'}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-left hover:bg-white/15 transition-all">
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">412</p>
                <p className="text-xs font-mono text-cyan-200 uppercase tracking-wider mt-1">{isId ? 'Inspeksi IKL' : 'Inspections'}</p>
                <p className="text-[10px] text-blue-100/60 mt-2">{isId ? 'Tercatat digital' : 'Digitally recorded'}</p>
              </div>

              <div className="bg-emerald-500/20 backdrop-blur-md border border-emerald-500/20 p-6 rounded-2xl text-left hover:bg-emerald-500/25 transition-all">
                <p className="text-3xl sm:text-4xl font-extrabold text-emerald-300 tracking-tight">142</p>
                <p className="text-xs font-mono text-emerald-200 uppercase tracking-wider mt-1">{isId ? 'Depot Sehat' : 'Healthy Depots'}</p>
                <p className="text-[10px] text-emerald-100/60 mt-2">Score &ge; 80% ({isId ? 'Laik Sehat' : 'Licensed'})</p>
              </div>

              <div className="bg-amber-500/20 backdrop-blur-md border border-amber-500/20 p-6 rounded-2xl text-left hover:bg-amber-500/25 transition-all">
                <p className="text-3xl sm:text-4xl font-extrabold text-amber-300 tracking-tight">31</p>
                <p className="text-xs font-mono text-amber-200 uppercase tracking-wider mt-1">{isId ? 'Perlu Pembinaan' : 'Needs Guidance'}</p>
                <p className="text-[10px] text-amber-100/60 mt-2">Score 60% - 79% ({isId ? 'Diberi Arahan' : 'Advised'})</p>
              </div>

              <div className="bg-red-500/20 backdrop-blur-md border border-red-500/20 p-6 rounded-2xl text-left hover:bg-red-500/25 transition-all">
                <p className="text-3xl sm:text-4xl font-extrabold text-red-300 tracking-tight">13</p>
                <p className="text-xs font-mono text-red-200 uppercase tracking-wider mt-1">{isId ? 'Tidak Layak' : 'Unhealthy'}</p>
                <p className="text-[10px] text-red-100/60 mt-2">Score &lt; 60% ({isId ? 'Peringatan' : 'Warned'})</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-left hover:bg-white/15 transition-all">
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">24</p>
                <p className="text-xs font-mono text-cyan-200 uppercase tracking-wider mt-1">{isId ? 'Petugas Aktif' : 'Active Officers'}</p>
                <p className="text-[10px] text-blue-100/60 mt-2">{isId ? 'Sanitarian Dinas' : 'Sanitarians active'}</p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5: Workflow Timeline */}
      <section id="workflow-section" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-xs font-mono tracking-wider text-blue-600 uppercase font-bold">
              {isId ? 'ALUR KERJA DIGITAL' : 'DIGITAL WORKFLOW'}
            </h2>
            <h3 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 tracking-tight">
              {isId ? 'Bagaimana Sistem SIDAMIU Bekerja' : 'How SIDAMIU Orchestrates Quality'}
            </h3>
            <p className="text-slate-500">
              {isId 
                ? 'Sinergi proses pengawasan dari Dinas Kesehatan hingga hasil penilaian akhir yang diterima pemilik depot.' 
                : 'A simplified, fully trace-backed loop bringing transparency from initial setup to public validation.'}
            </p>
          </div>

          {/* Timeline Visual Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 relative">
            
            {/* Visual dashed connector line for desktop */}
            <div className="absolute top-14 left-10 right-10 h-0.5 border-t border-dashed border-slate-200 hidden xl:block -z-10" />

            {steps.map((st, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 hover:bg-white hover:shadow-lg transition-all duration-300 relative text-left group"
              >
                {/* Step indicator circle */}
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0A4DA2] font-mono font-bold text-sm mb-4 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all shadow-sm">
                  0{idx + 1}
                </div>

                {/* Role/Category badge */}
                <span className="px-2 py-0.5 rounded bg-blue-100 text-[#0A4DA2] font-mono text-[10px] font-bold uppercase tracking-wider">
                  {st.role}
                </span>

                <h4 className="text-sm font-bold text-slate-900 mt-3 mb-1.5">
                  {st.title}
                </h4>
                
                <p className="text-xs text-slate-500 leading-relaxed">
                  {st.desc}
                </p>

                {/* Mini arrow connector for desktop */}
                {idx < 5 && (
                  <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 hidden xl:block text-slate-300 pointer-events-none group-hover:text-blue-500 transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6: Modern Footer */}
      <footer id="landing-footer" className="bg-slate-900 text-slate-400 py-16 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
            
            {/* Brand details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0A4DA2] to-[#00C6FF] flex items-center justify-center shadow-md">
                  <Droplet className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-sans font-bold text-lg tracking-tight">SIDAMIU</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                {isId 
                  ? 'Sistem Informasi Depot Air Minum Isi Ulang berbasis digital untuk monitoring Inspeksi Kesehatan Lingkungan secara real-time. Membantu mewujudkan sanitasi air minum perkotaan yang sehat.'
                  : 'Sistem Informasi Depot Air Minum Isi Ulang - Integrated Environmental Health Inspection software empowering cities with real-time sanitation monitoring.'}
              </p>
              <p className="text-[10px] font-mono text-slate-500">
                Surabaya Smart City Command Center &copy; 2026
              </p>
            </div>

            {/* Links 1 */}
            <div className="lg:col-span-2.5 space-y-3.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold">{isId ? 'Tautan Cepat' : 'Quick Links'}</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#about-section" className="hover:text-white transition-colors">{isId ? 'Tentang Sistem' : 'About'}</a></li>
                <li><a href="#features-section" className="hover:text-white transition-colors">{isId ? 'Fitur Pengawasan' : 'Features'}</a></li>
                <li><a href="#stats-section" className="hover:text-white transition-colors">{isId ? 'Rangkuman Statistik' : 'Statistics'}</a></li>
                <li><a href="#workflow-section" className="hover:text-white transition-colors">{isId ? 'Alur Pengisian IKL' : 'Workflow'}</a></li>
              </ul>
            </div>

            {/* Links 2 */}
            <div className="lg:col-span-2.5 space-y-3.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold">{isId ? 'Kontak Layanan' : 'Contact Support'}</h4>
              <p className="text-xs leading-relaxed">
                {isId ? 'Dinas Kesehatan Kota Surabaya' : 'Surabaya City Health Office'}<br />
                Jl. Cemara No. 12, Surabaya, Jawa Timur<br />
                <span className="text-slate-300">support@sidamiu.go.id</span>
              </p>
            </div>

            {/* Developer note (Linear / Apple credits) */}
            <div className="lg:col-span-2 flex flex-col justify-end items-start md:items-end space-y-1 text-xs font-mono text-slate-500">
              <span className="text-white font-semibold">Premium Enterprise SaaS</span>
              <span>Built for Dinas Kesehatan</span>
              <span>v2.4.0 Stable</span>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>&copy; 2026 SIDAMIU. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white transition-colors">{isId ? 'Kebijakan Privasi' : 'Privacy Policy'}</a>
              <a href="#" className="hover:text-white transition-colors">{isId ? 'Syarat Ketentuan' : 'Terms of Service'}</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
