import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  TrendingUp, 
  CheckCircle, 
  AlertTriangle, 
  Database, 
  Clock, 
  ChevronRight, 
  ShieldCheck, 
  Activity,
  ArrowUpRight,
  TrendingDown,
  Building,
  UserCheck,
  Eye,
  FileSpreadsheet
} from 'lucide-react';
import { Depot, Inspection, AuditLog } from '../types';

interface AdminDashboardProps {
  depots: Depot[];
  inspections: Inspection[];
  logs: AuditLog[];
  language: 'id' | 'en';
  onNavigateToView: (view: string) => void;
  onSelectDepot: (depot: Depot) => void;
}

export default function AdminDashboard({
  depots,
  inspections,
  logs,
  language,
  onNavigateToView,
  onSelectDepot
}: AdminDashboardProps) {
  const isId = language === 'id';
  const [chartTab, setChartTab] = useState<'area' | 'bar' | 'pie' | 'radar'>('area');
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  // Widget calculations based on seed data
  const totalDepots = depots.length;
  const healthyCount = depots.filter(d => d.status === 'sehat').length;
  const needPembinaan = depots.filter(d => d.status === 'perlu_pembinaan').length;
  const unhealthyCount = depots.filter(d => d.status === 'tidak_sehat').length;

  const averageScore = Math.round(
    depots.reduce((acc, d) => acc + (d.lastScore || 0), 0) / (depots.filter(d => d.lastScore).length || 1)
  );

  const inspectionsTodayCount = 1; // Simulated
  const inspectionsThisMonth = inspections.length;

  // Custom mock district metrics for the interactive map
  const DISTRICTS = [
    { name: 'Kecamatan Gubeng', depotsCount: 14, score: 90, healthy: 12, unhealthy: 0, warning: 2, color: 'text-emerald-500', fill: 'rgba(22, 163, 74, 0.15)' },
    { name: 'Kecamatan Tambaksari', depotsCount: 18, score: 62, healthy: 8, unhealthy: 6, warning: 4, color: 'text-amber-500', fill: 'rgba(245, 158, 11, 0.15)' },
    { name: 'Kecamatan Tegalsari', depotsCount: 11, score: 81, healthy: 9, unhealthy: 0, warning: 2, color: 'text-emerald-500', fill: 'rgba(22, 163, 74, 0.15)' },
    { name: 'Kecamatan Rungkut', depotsCount: 16, score: 92, healthy: 15, unhealthy: 0, warning: 1, color: 'text-emerald-500', fill: 'rgba(22, 163, 74, 0.15)' },
    { name: 'Kecamatan Wonokromo', depotsCount: 12, score: 55, healthy: 4, unhealthy: 5, warning: 3, color: 'text-red-500', fill: 'rgba(220, 38, 38, 0.15)' }
  ];

  const activeDistrict = selectedDistrict 
    ? DISTRICTS.find(d => d.name === selectedDistrict) 
    : DISTRICTS[0];

  return (
    <div id="admin-dashboard-container" className="space-y-8 animate-fade-in p-1">
      
      {/* Upper header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Pusat Kendala Informasi Kesehatan' : 'Health Intelligence Center'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Monitor status sanitasi, kinerja petugas, dan data pemetaan GIS Surabaya.' : 'Monitor hygiene indices, officer performance, and geo-hazard mappings.'}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => onNavigateToView('ikl-form')}
            className="px-4 py-2.5 rounded-xl bg-[#0A4DA2] hover:bg-[#1976D2] text-white text-xs font-semibold tracking-wide shadow-md shadow-blue-900/10 transition-all flex items-center space-x-2"
          >
            <Activity className="w-4 h-4" />
            <span>{isId ? 'Mulai Inspeksi Baru' : 'Launch New Audit'}</span>
          </button>
        </div>
      </div>

      {/* 8 GRID WIDGETS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Widget 1: Total Depot */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'TOTAL DEPOT REGISTRASI' : 'REGISTERED DEPOTS'}</span>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">{totalDepots}</p>
            <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>+4 {isId ? 'bulan ini' : 'this month'}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Database className="w-5 h-5" />
          </div>
        </div>

        {/* Widget 2: Inspections Today */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'INSPEKSI HARI INI' : 'INSPECTIONS TODAY'}</span>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">{inspectionsTodayCount}</p>
            <div className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{isId ? 'Sisa 2 agenda lagi' : '2 remaining'}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        {/* Widget 3: Average Score */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'RATA-RATA SKOR' : 'AVG COMPLIANCE'}</span>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">{averageScore}%</p>
            <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>+1.4% {isId ? 'dari triwulan I' : 'from Q1'}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        {/* Widget 4: Inspections This Month */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'TOTAL BULAN INI' : 'TOTAL THIS MONTH'}</span>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">{inspectionsThisMonth}</p>
            <div className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 flex items-center space-x-1">
              <span>{isId ? 'Target 30 selesai' : 'Target: 30 audits'}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Widget 5: Healthy Depot */}
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">{isId ? 'DEPOT SEHAT (LAYAK)' : 'HEALTHY STATUS'}</span>
            <p className="text-3xl font-bold text-emerald-800 dark:text-emerald-300">{healthyCount}</p>
            <p className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80">
              {Math.round((healthyCount / totalDepots) * 100)}% {isId ? 'dari total depot' : 'of metropolitan total'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

        {/* Widget 6: Unhealthy Depot */}
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200/60 dark:border-red-900 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-red-600 dark:text-red-400 uppercase tracking-widest block">{isId ? 'TIDAK LAYAK SEHAT' : 'UNHEALTHY RATIO'}</span>
            <p className="text-3xl font-bold text-red-800 dark:text-red-300">{unhealthyCount}</p>
            <p className="text-[10px] text-red-600/80 dark:text-red-400/80">
              {isId ? 'Diberikan surat teguran keras' : 'Formal warnings issued'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/60 text-red-700 dark:text-red-300 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        {/* Widget 7: Need Guidance (Pembinaan) */}
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 uppercase tracking-widest block">{isId ? 'PERLU PEMBINAAN' : 'NEEDS GUIDANCE'}</span>
            <p className="text-3xl font-bold text-amber-800 dark:text-amber-300">{needPembinaan}</p>
            <p className="text-[10px] text-amber-600/80 dark:text-amber-400/80">
              {isId ? 'Butuh follow up sanitarian' : 'Awaiting follow-up visits'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        {/* Widget 8: Officer active status */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'PETUGAS SANITARIAN' : 'ACTIVE SURVEYORS'}</span>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">12</p>
            <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>4 {isId ? 'sedang dinas luar' : 'on active field duty'}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* SECTION CHARTS & MAP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Chart View Module (Left: 7/12 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
                {isId ? 'Visualisasi Metrik & Tren Kualitas' : 'Quality Analytics & Trend Tracker'}
              </h3>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                {isId ? 'Grafik cerdas sebaran kelayakan depot air minum.' : 'Dynamic compliance representations across districts.'}
              </p>
            </div>

            {/* Premium Chart selector tabs */}
            <div className="flex bg-slate-100 dark:bg-slate-900 rounded-lg p-1 text-[11px] font-semibold">
              <button 
                onClick={() => setChartTab('area')}
                className={`px-3 py-1.5 rounded-md transition-all ${chartTab === 'area' ? 'bg-white dark:bg-slate-800 text-[#0A4DA2] dark:text-blue-300 shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
              >
                {isId ? 'Tren' : 'Trend'}
              </button>
              <button 
                onClick={() => setChartTab('bar')}
                className={`px-3 py-1.5 rounded-md transition-all ${chartTab === 'bar' ? 'bg-white dark:bg-slate-800 text-[#0A4DA2] dark:text-blue-300 shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
              >
                {isId ? 'Kecamatan' : 'Districts'}
              </button>
              <button 
                onClick={() => setChartTab('pie')}
                className={`px-3 py-1.5 rounded-md transition-all ${chartTab === 'pie' ? 'bg-white dark:bg-slate-800 text-[#0A4DA2] dark:text-blue-300 shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
              >
                {isId ? 'Rasio' : 'Ratios'}
              </button>
              <button 
                onClick={() => setChartTab('radar')}
                className={`px-3 py-1.5 rounded-md transition-all ${chartTab === 'radar' ? 'bg-white dark:bg-slate-800 text-[#0A4DA2] dark:text-blue-300 shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
              >
                {isId ? 'Parameter' : 'Sections'}
              </button>
            </div>
          </div>

          <div className="p-6 flex items-center justify-center min-h-[300px]">
            {/* AREA CHART - MONTHLY INSPECTION COUNTS */}
            {chartTab === 'area' && (
              <div className="w-full space-y-4">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>{isId ? 'Jumlah Inspeksi per Bulan' : 'Inspection Audits Monthly'}</span>
                  <span>Jan - Jun 2026</span>
                </div>
                {/* SVG Area Chart */}
                <div className="relative h-56 w-full">
                  <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00C6FF" stopOpacity="0.45"/>
                        <stop offset="100%" stopColor="#0A4DA2" stopOpacity="0.0"/>
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(200,200,200,0.15)" strokeWidth="1"/>
                    <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(200,200,200,0.15)" strokeWidth="1"/>
                    <line x1="0" y1="160" x2="500" y2="160" stroke="rgba(200,200,200,0.15)" strokeWidth="1"/>
                    
                    {/* Glowing curve area */}
                    <path 
                      d="M 10 160 C 90 120, 100 130, 180 80 C 260 40, 280 110, 370 70 C 450 40, 480 20, 490 20 L 490 180 L 10 180 Z" 
                      fill="url(#areaGrad)" 
                    />
                    
                    {/* Border stroke path */}
                    <path 
                      d="M 10 160 C 90 120, 100 130, 180 80 C 260 40, 280 110, 370 70 C 450 40, 480 20, 490 20" 
                      fill="none" 
                      stroke="#00C6FF" 
                      strokeWidth="3.5" 
                      strokeLinecap="round"
                    />

                    {/* Interactive dots */}
                    <circle cx="10" cy="160" r="5" fill="#1976D2" stroke="#fff" strokeWidth="2" />
                    <circle cx="180" cy="80" r="5" fill="#1976D2" stroke="#fff" strokeWidth="2" />
                    <circle cx="370" cy="70" r="5" fill="#1976D2" stroke="#fff" strokeWidth="2" />
                    <circle cx="490" cy="20" r="6" fill="#00C6FF" stroke="#fff" strokeWidth="2.5" className="animate-pulse" />
                  </svg>
                  {/* Tooltip Overlay */}
                  <div className="absolute top-4 right-10 bg-slate-900/90 text-white p-2.5 rounded-xl border border-slate-700 text-[10px] space-y-1 shadow-lg backdrop-blur-md">
                    <p className="font-bold">{isId ? 'Juni (Terbaru)' : 'June (Latest)'}</p>
                    <p className="text-cyan-400">Inspeksi: <span className="font-bold text-white">48 kali</span></p>
                    <p className="text-emerald-400">Sehat: <span className="font-bold text-white">91.2%</span></p>
                  </div>
                </div>
                {/* Labels */}
                <div className="flex justify-between px-2 text-[10px] font-mono text-slate-400 uppercase">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>Mei</span>
                  <span>Jun</span>
                </div>
              </div>
            )}

            {/* BAR CHART - TOP DISTRICT COUNTS */}
            {chartTab === 'bar' && (
              <div className="w-full space-y-4">
                <p className="text-xs text-slate-400 font-mono mb-2">{isId ? 'Volume Depot Terdaftar per Kecamatan' : 'Water Depot Density per District'}</p>
                <div className="space-y-3.5">
                  {DISTRICTS.map((dst, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <span>{dst.name}</span>
                        <span>{dst.depotsCount} {isId ? 'depot' : 'depots'} ({dst.score}% {isId ? 'sehat' : 'healthy'})</span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(dst.depotsCount / 20) * 100}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-[#0A4DA2] to-[#00C6FF] rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PIE CHART - RATIOS */}
            {chartTab === 'pie' && (
              <div className="flex flex-col sm:flex-row items-center justify-around gap-8 w-full">
                {/* Donut SVG */}
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full transform -rotate-95" viewBox="0 0 42 42">
                    <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#E2E8F0" strokeWidth="4.5" />
                    {/* Sehat: 142/186 = 76% (stroke-dasharray="76 24" offset="0") */}
                    <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#16A34A" strokeWidth="5" strokeDasharray="76 24" strokeDashoffset="0" />
                    {/* Pembinaan: 31/186 = 17% (stroke-dasharray="17 83" offset="-76") */}
                    <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#F59E0B" strokeWidth="5" strokeDasharray="17 83" strokeDashoffset="-76" />
                    {/* Tidak Sehat: 13/186 = 7% (stroke-dasharray="7 93" offset="-93") */}
                    <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#DC2626" strokeWidth="5" strokeDasharray="7 93" strokeDashoffset="-93" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xl font-extrabold text-slate-800 dark:text-white">{totalDepots}</span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">{isId ? 'Total Depot' : 'Total'}</span>
                  </div>
                </div>
                {/* Legends */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex items-center space-x-3 bg-emerald-50 dark:bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/40">
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{healthyCount} {isId ? 'Sehat' : 'Healthy'}</span>
                      <p className="text-[10px] text-slate-400">76.3% ({isId ? 'Memiliki sertifikat' : 'Certified'})</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 bg-amber-50 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-100 dark:border-amber-900/40">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500" />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{needPembinaan} {isId ? 'Perlu Pembinaan' : 'Under Advise'}</span>
                      <p className="text-[10px] text-slate-400">16.7% ({isId ? 'Butuh bimbingan' : 'Needs tracking'})</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 bg-red-50 dark:bg-red-950/20 p-2.5 rounded-xl border border-red-100 dark:border-red-900/40">
                    <span className="w-3.5 h-3.5 rounded-full bg-red-500" />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{unhealthyCount} {isId ? 'Tidak Layak' : 'Critical'}</span>
                      <p className="text-[10px] text-slate-400">7.0% ({isId ? 'Segera dibina' : 'Restricted'})</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RADAR CHART - SECTIONS SCORING */}
            {chartTab === 'radar' && (
              <div className="flex flex-col sm:flex-row items-center justify-around gap-8 w-full">
                {/* SVG Radar */}
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    {/* Nested grids pentagon */}
                    <polygon points="50,10 90,40 75,90 25,90 10,40" fill="none" stroke="rgba(200,200,200,0.15)" strokeWidth="1" />
                    <polygon points="50,25 80,47 68,80 32,80 20,47" fill="none" stroke="rgba(200,200,200,0.15)" strokeWidth="1" />
                    <polygon points="50,40 70,55 62,70 38,70 30,55" fill="none" stroke="rgba(200,200,200,0.15)" strokeWidth="1" />
                    
                    {/* Outer Label points */}
                    <circle cx="50" cy="10" r="2" fill="#0A4DA2" />
                    <circle cx="90" cy="40" r="2" fill="#0A4DA2" />
                    <circle cx="75" cy="90" r="2" fill="#0A4DA2" />
                    <circle cx="25" cy="90" r="2" fill="#0A4DA2" />
                    <circle cx="10" cy="40" r="2" fill="#0A4DA2" />

                    {/* Actual data vector overlay (glowing blue radar) */}
                    <polygon points="50,18 85,42 70,82 30,85 18,35" fill="rgba(0, 198, 255, 0.25)" stroke="#00C6FF" strokeWidth="2" />
                  </svg>
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[9px] font-mono bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded">A-B (Lokasi/Gedung)</span>
                  <span className="absolute right-0 top-1/3 text-[9px] font-mono bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded">C-D (Filter/Baku)</span>
                  <span className="absolute bottom-1 right-2 text-[9px] font-mono bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded">E (Sterilisasi)</span>
                  <span className="absolute bottom-1 left-2 text-[9px] font-mono bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded">F-G (Hygiene)</span>
                  <span className="absolute left-0 top-1/3 text-[9px] font-mono bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded">H (Izin)</span>
                </div>
                <div className="max-w-xs space-y-2 text-xs">
                  <p className="font-bold text-slate-800 dark:text-slate-200">{isId ? 'Kekuatan Sektor' : 'Sector Performance Indices'}</p>
                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    {isId 
                      ? 'Peralatan sterilisasi (UV) dan kualitas air baku mendapat rata-rata kepatuhan tertinggi sebesar 94.2%. Masalah terbesar terdapat pada aspek higiene karyawan (80%).' 
                      : 'Sterilization (UV) and Raw Water logistics yield the highest compliance average at 94.2%. Employees hygiene holds the weakest compliance at 80.1%.'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs flex justify-between items-center px-6">
            <span className="text-slate-400 font-mono text-[10px]">{isId ? 'UPDATE TERAKHIR: HARI INI' : 'LAST REFRESH: TODAY'} 08:30</span>
            <button onClick={() => onNavigateToView('reports')} className="text-[#0A4DA2] dark:text-blue-400 hover:underline flex items-center space-x-1 font-bold">
              <span>{isId ? 'Ekspor Laporan Penuh' : 'Download Full Excel'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* GIS Region List Card (Right: 5/12 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700">
            <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
              {isId ? 'Status Wilayah Kerja' : 'District Health Status'}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Klik kecamatan untuk melihat pemetaan risiko sanitasi.' : 'Select a district to view geo-risk parameters.'}
            </p>
          </div>

          {/* Interactive Custom SVG Map Region List */}
          <div className="p-6 flex flex-col space-y-5">
            {/* Minimalist interactive district map simulation */}
            <div className="relative h-32 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200/50 dark:border-slate-700 flex items-center justify-center overflow-hidden">
              <svg className="w-48 h-full" viewBox="0 0 100 50">
                {DISTRICTS.map((dst, i) => {
                  const points = [
                    '10,10 40,8 35,28 15,30', // Wonokromo
                    '35,10 65,5 70,25 40,28', // Gubeng
                    '65,8 90,12 85,32 70,25',  // Tegalsari
                    '20,30 50,28 45,48 15,45', // Tambaksari
                    '50,28 85,32 80,48 45,48'  // Rungkut
                  ][i];
                  const isActive = selectedDistrict === dst.name || (!selectedDistrict && i === 0);
                  return (
                    <polygon 
                      key={i}
                      points={points} 
                      fill={isActive ? '#0A4DA2' : dst.fill}
                      stroke={isActive ? '#00C6FF' : '#1976D2'}
                      strokeWidth={isActive ? '1.5' : '0.5'}
                      className="cursor-pointer transition-colors hover:fill-blue-500/30"
                      onClick={() => setSelectedDistrict(dst.name)}
                    />
                  );
                })}
              </svg>
              <div className="absolute top-2 left-2 bg-white/90 dark:bg-slate-800/90 text-[8px] font-mono border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded-md shadow-xs">
                {isId ? 'PETA SKOR METROPOLIS' : 'METROPOLIS GIS'}
              </div>
            </div>

            {/* List items representing districts */}
            <div className="space-y-2">
              {DISTRICTS.map((dst, i) => {
                const isActive = selectedDistrict === dst.name || (!selectedDistrict && i === 0);
                return (
                  <button
                    key={i}
                    onClick={() => setSelectedDistrict(dst.name)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                      isActive 
                        ? 'bg-blue-50/70 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900 shadow-xs' 
                        : 'bg-white dark:bg-slate-800 border-slate-200/50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3 truncate">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? 'bg-[#0A4DA2] text-white' : 'bg-slate-50 dark:bg-slate-900 text-slate-500'}`}>
                        <Building className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">{dst.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                          {dst.depotsCount} {isId ? 'depot terdaftar' : 'depots listed'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-bold ${dst.score >= 80 ? 'text-emerald-600' : dst.score >= 60 ? 'text-amber-500' : 'text-red-500'}`}>
                        {dst.score}%
                      </span>
                      <p className="text-[8px] font-mono text-slate-400 uppercase leading-none mt-0.5">
                        {dst.score >= 80 ? (isId ? 'Sehat' : 'Healthy') : dst.score >= 60 ? (isId ? 'Binaan' : 'Advised') : (isId ? 'Rentan' : 'Risk')}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-center">
            <button onClick={() => onNavigateToView('gis-map')} className="text-[#0A4DA2] dark:text-blue-400 hover:underline font-bold text-xs inline-flex items-center space-x-1.5">
              <span>{isId ? 'Buka Peta GIS Lengkap' : 'Open Full GIS Command Center'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* RECENT ACTIVITIES & HIGH RISK WARNINGS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Activity Log list (8/12 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700 flex items-center justify-between">
            <div>
              <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
                {isId ? 'Aktivitas & Log Sistem Terbaru' : 'Recent System Activity Logs'}
              </h3>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                {isId ? 'Pelacakan audit langsung terhadap data masuk.' : 'Audit logs mapping real-time operational updates.'}
              </p>
            </div>
            <button onClick={() => onNavigateToView('audit-trail')} className="text-xs text-[#0A4DA2] dark:text-blue-400 hover:underline font-bold">
              {isId ? 'Lihat Semua Audit' : 'Audit Trail'}
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {logs.slice(0, 4).map((log) => (
              <div key={log.id} className="p-4.5 hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-all flex items-start justify-between gap-4">
                <div className="flex items-start space-x-3.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    log.action === 'CREATE' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' :
                    log.action === 'INSPECT' ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400' :
                    'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                  }`}>
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                      <span className="font-bold">{log.userName}</span> ({log.role.toUpperCase()})
                    </p>
                    <p className="text-xs font-bold text-slate-900 dark:text-white mt-1">{log.details}</p>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">{log.timestamp} &bull; IP: {log.ip}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono text-[9px] font-bold">
                  {log.action}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Unhealthy Warnings Panel (4/12 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700 bg-red-50/30 dark:bg-red-950/10">
            <h3 className="font-sans font-bold text-base text-red-700 dark:text-red-400 flex items-center space-x-2 leading-none">
              <AlertTriangle className="w-4.5 h-4.5" />
              <span>{isId ? 'Tindakan Mendesak' : 'Critical Violations'}</span>
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Depot air terbukti tidak sehat atau melanggar perizinan.' : 'Registered depots requiring immediate penalty reviews.'}
            </p>
          </div>

          <div className="p-6 space-y-4 flex-1">
            {depots.filter(d => d.status === 'tidak_sehat').map((dp) => (
              <div 
                key={dp.id} 
                onClick={() => onSelectDepot(dp)}
                className="p-3.5 rounded-xl border border-red-100 dark:border-red-950 bg-red-50/20 dark:bg-red-950/5 hover:bg-red-50/40 dark:hover:bg-red-950/10 transition-colors cursor-pointer space-y-2 text-left"
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-red-700 dark:text-red-400">{dp.name}</span>
                  <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 text-[9px] font-bold">
                    Score {dp.lastScore}%
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {dp.address} &bull; {dp.district}
                </p>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 pt-1 border-t border-red-100/50 dark:border-red-950/50">
                  <span>{isId ? 'Pemeriksa: Budi S.' : 'Officer: Budi S.'}</span>
                  <span className="text-red-600 dark:text-red-400 font-bold">{isId ? 'Teguran Ke-1' : '1st Warning'}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-center">
            <span className="text-slate-400 font-mono text-[9px]">
              {isId ? 'Hukum & Perda Sanitasi No. 12 Tahun 2024' : 'Municipal Sanitation Order No. 12/2024'}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
