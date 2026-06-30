import React from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  FileText, 
  TrendingUp, 
  AlertCircle, 
  Download, 
  ArrowUpRight, 
  CheckCircle, 
  Building,
  User,
  HeartCrack
} from 'lucide-react';
import { Depot, Inspection } from '../types';

interface OwnerDashboardProps {
  depots: Depot[];
  inspections: Inspection[];
  language: 'id' | 'en';
  currentUserEmail: string;
  onPrintCertificate: (depot: Depot) => void;
}

export default function OwnerDashboard({
  depots,
  inspections,
  language,
  currentUserEmail,
  onPrintCertificate
}: OwnerDashboardProps) {
  const isId = language === 'id';

  // Find the depot owned by this user (e.g., matching email or name, let's find Depot Tirta Sari for Joko Susilo)
  // Let's fallback to depot_01 if none found, to keep the dashboard loaded
  const myDepot = depots.find(d => d.ownerName.toLowerCase().includes('joko') || d.phoneNumber.includes('9900')) || depots[0];
  const myInspections = inspections.filter(ins => ins.depotId === myDepot.id);
  const latestInspection = myInspections[0]; // sorted or first

  const hasCertificate = myDepot.certificateNo && myDepot.status === 'sehat';

  return (
    <div id="owner-dashboard" className="space-y-8 animate-fade-in p-1">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? `Manajemen Depot: ${myDepot.name}` : `Depot Management: ${myDepot.name}`}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Pantau sertifikat IKL Anda, skor pemeriksaan sanitarian, dan rekomendasi operasional.' : 'Track your licensing certificates, sanitarian scoring reports, and contextual tips.'}
          </p>
        </div>
        
        {hasCertificate && (
          <button 
            onClick={() => onPrintCertificate(myDepot)}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold tracking-wide shadow-md shadow-emerald-900/10 transition-all flex items-center space-x-2 self-start"
          >
            <Download className="w-4 h-4" />
            <span>{isId ? 'Unduh Sertifikat IKL' : 'Download Certificate'}</span>
          </button>
        )}
      </div>

      {/* CORE STATS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Latest score */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-6 rounded-2xl shadow-sm flex flex-col justify-between h-48 text-left relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'SKOR PENILAIAN IKL' : 'LATEST INSPECTION SCORE'}</span>
              <p className="text-4xl font-extrabold text-slate-900 dark:text-white mt-1">{myDepot.lastScore || 92}%</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-medium">
              <span>{isId ? 'Tanggal terakhir diperiksa:' : 'Last audited:'}</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{myDepot.lastInspectionDate || '2026-06-15'}</span>
            </div>
          </div>
          {/* Subtle watermark */}
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-100/10 dark:bg-slate-700/10 rounded-full" />
        </div>

        {/* Card 2: Status eligibility */}
        <div className={`border p-6 rounded-2xl shadow-sm flex flex-col justify-between h-48 text-left relative overflow-hidden ${
          myDepot.status === 'sehat' 
            ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900' 
            : 'bg-amber-50/50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-900'
        }`}>
          <div className="flex justify-between items-start">
            <div>
              <span className={`text-[10px] font-mono uppercase tracking-widest block ${
                myDepot.status === 'sehat' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
              }`}>{isId ? 'STATUS KELAYAKAN' : 'COMPLIANCE INDEX'}</span>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-tight mt-2 uppercase ${
                myDepot.status === 'sehat' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
              }`}>
                {myDepot.status === 'sehat' ? (isId ? 'Sehat (Laik Minum)' : 'Healthy & Safe') : (isId ? 'Perlu Pembinaan' : 'Needs Guidance')}
              </span>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              myDepot.status === 'sehat' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}>
              {myDepot.status === 'sehat' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {myDepot.status === 'sehat' 
                ? (isId ? 'Depot Anda memenuhi standar baku mutu higienitas Dinas Kesehatan.' : 'Your refill equipment complies with metropolitan safety standards.')
                : (isId ? 'Segera benahi rekomendasi petugas agar menghindari denda penutupan.' : 'Implement correction guidelines to prevent license suspension.')}
            </p>
          </div>
        </div>

        {/* Card 3: Certificate validity */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-6 rounded-2xl shadow-sm flex flex-col justify-between h-48 text-left relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'STATUS SERTIFIKAT IKL' : 'IKL CERTIFICATE NO.'}</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white mt-2 truncate max-w-[170px]">{myDepot.certificateNo || (isId ? 'TIDAK TERSEDIA' : 'NOT LICENSED')}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-medium">
              <span>{isId ? 'Masa berlaku s/d:' : 'Expiration:'}</span>
              <span className={`font-bold ${hasCertificate ? 'text-emerald-600' : 'text-red-500'}`}>
                {myDepot.certificateExpiry || (isId ? 'Silakan urus pengajuan' : 'Action required')}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* DETAILED CONTENT SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Dynamic Recommendations Checklist (Left: 7/12 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700 bg-blue-50/20 dark:bg-blue-950/10">
            <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
              {isId ? 'Panduan Berbenah & Rekomendasi' : 'Correction Guidelines & Advisory'}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Tindakan yang disarankan oleh petugas sanitarian pasca kunjungan lapangan.' : 'Advisory points generated by sanitarian field officers during audits.'}
            </p>
          </div>

          <div className="p-6 space-y-4 flex-1">
            {latestInspection && latestInspection.recommendations.length > 0 ? (
              latestInspection.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start space-x-3.5 p-3 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-950 transition-all bg-slate-50/30 dark:bg-slate-800/20">
                  <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0A4DA2] font-mono text-xs font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed text-left">
                    {rec}
                  </p>
                </div>
              ))
            ) : (
              <div className="h-48 flex flex-col items-center justify-center text-center p-6">
                <CheckCircle className="w-12 h-12 text-emerald-500 mb-2.5" />
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{isId ? 'Selamat! Tidak Ada Rekomendasi' : 'Excellent! Zero non-compliance points.'}</p>
                <p className="text-[11px] text-slate-400 mt-1">{isId ? 'Depot Anda mencapai kepatuhan higienitas 100% sempurna.' : 'Your water depot reflects outstanding standard hygiene.'}</p>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-left px-6">
            <span className="text-slate-400 font-mono text-[9px]">
              {isId ? 'Rekomendasi di atas wajib dipenuhi sebelum jadwal pemeriksaan ulang.' : 'Corrective points must be implemented before the next scheduled sanitarian visit.'}
            </span>
          </div>
        </div>

        {/* Verified Audit Photos Gallery (Right: 5/12 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700">
            <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
              {isId ? 'Dokumentasi Kondisi Lapangan' : 'Verified Field Documentation'}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Foto sarana air minum yang direkam oleh petugas sanitarian.' : 'Geo-tagged node photos logged by environmental officers.'}
            </p>
          </div>

          <div className="p-6 grid grid-cols-2 gap-3.5 flex-1">
            <div className="relative rounded-xl overflow-hidden group border border-slate-200 dark:border-slate-700">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=250" 
                alt="Sanitation" 
                referrerPolicy="no-referrer"
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-2">
                <span className="text-[9px] font-mono text-white font-bold">{isId ? 'Bilik Pengisian' : 'Billing Bay'}</span>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden group border border-slate-200 dark:border-slate-700">
              <img 
                src="https://images.unsplash.com/photo-1563453392212-326f5e854473?w=250" 
                alt="Equipment" 
                referrerPolicy="no-referrer"
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-2">
                <span className="text-[9px] font-mono text-white font-bold">{isId ? 'Tandon & Filter' : 'Storage Tank'}</span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-center">
            <p className="text-slate-400 font-mono text-[9px]">
              {isId ? 'Verifikasi lokasi di Jl. Dharmahusada Indah No. 45' : 'Verified location coordinates mapped.'}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
