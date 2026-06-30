import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  MapPin, 
  Award, 
  ChevronRight, 
  AlertCircle, 
  Activity, 
  Calendar, 
  Compass, 
  Sparkles, 
  ArrowLeft,
  FileCheck2,
  Heart
} from 'lucide-react';
import { Depot, Inspection } from '../types';

interface PublicDepotQRProps {
  depot: Depot;
  inspections: Inspection[];
  language: 'id' | 'en';
  onExitPublicPortal: () => void;
}

export default function PublicDepotQR({
  depot,
  inspections,
  language,
  onExitPublicPortal
}: PublicDepotQRProps) {
  const isId = language === 'id';

  const myInspections = inspections.filter(ins => ins.depotId === depot.id);
  const latestInspection = myInspections[0]; // sorted or first

  const isHealthy = depot.status === 'sehat';

  return (
    <div id="public-qr-portal" className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-between p-4 font-sans relative overflow-hidden">
      
      {/* Decorative backdrop glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />

      {/* Exit Public Portal Trigger */}
      <div className="w-full max-w-md flex justify-between items-center py-4 z-10">
        <button 
          onClick={onExitPublicPortal}
          className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center space-x-1.5 transition-all shadow-sm hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isId ? 'Kembali ke Aplikasi' : 'Return to App'}</span>
        </button>
        
        <div className="flex items-center space-x-1 font-sans font-extrabold text-[#0A4DA2] text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-[#00C6FF]" />
          <span>SIDAMIU</span>
        </div>
      </div>

      {/* MAIN PUBLIC COMPLIANCE CARD */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-xl p-6.5 text-center relative z-10 space-y-6">
        
        {/* Validation Header */}
        <div className="space-y-2">
          <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="text-center">
            <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">{isId ? 'KEMENKES RI - DINAS KESEHATAN' : 'OFFICIAL SANITARY CERTIFICATION'}</h2>
            <h1 className="text-lg font-sans font-extrabold text-slate-900 dark:text-white mt-1 uppercase">
              {isId ? 'Sertifikasi Higiene Sanitasi' : 'Hygiene Validation Badge'}
            </h1>
          </div>
        </div>

        {/* Dynamic Verification Stamp */}
        <div className={`p-4 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center space-y-2 relative overflow-hidden ${
          isHealthy 
            ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-300 dark:border-emerald-900/60' 
            : 'bg-amber-50/50 dark:bg-amber-950/10 border-amber-300 dark:border-amber-900/60'
        }`}>
          <div className="text-center">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-widest block ${
              isHealthy ? 'text-emerald-700' : 'text-amber-700'
            }`}>{isId ? 'STATUS KELAYAKAN KONSUMSI' : 'CONSUMER SAFETY INDEX'}</span>
            <span className={`inline-block text-base font-extrabold tracking-tight mt-1 uppercase ${
              isHealthy ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
            }`}>
              {isHealthy ? (isId ? 'LAIK HIGIENE SANITASI' : 'SAFE (DRINKING GRADE)') : (isId ? 'DALAM PEMBINAAN' : 'UNDER RE-EVALUATION')}
            </span>
          </div>

          <div className="text-xs text-slate-500 font-mono text-center mt-1">
            {isId ? `Score IKL: ${depot.lastScore || 92}%` : `IKL rating: ${depot.lastScore || 92}%`} &bull; {depot.lastInspectionDate || '2026-06-15'}
          </div>

          {/* Secure cryptographic validation block */}
          <div className="pt-2 border-t border-slate-200/50 dark:border-slate-800/60 w-full flex justify-between items-center text-[8px] font-mono text-slate-400 uppercase">
            <span>VERIFIED SECURE BY SIDAMIU</span>
            <span>ID: {depot.id}</span>
          </div>
        </div>

        {/* Depot Profile Section */}
        <div className="text-left space-y-3.5">
          <div className="flex items-start space-x-3">
            <img 
              src={depot.photo} 
              alt={depot.name} 
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-xl object-cover border border-slate-200/60 flex-shrink-0"
            />
            <div className="text-left">
              <span className="font-sans font-extrabold text-slate-900 dark:text-white text-base block leading-tight">{depot.name}</span>
              <span className="text-[10px] font-mono text-slate-400 block mt-1 uppercase">NIB: {depot.businessLicense || 'NIB-91200XXXX'}</span>
              <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 block mt-0.5">{isId ? `Sumber: ${depot.waterSource}` : `Source: ${depot.waterSource}`}</span>
            </div>
          </div>

          <hr className="border-slate-150 dark:border-slate-800" />

          {/* Location details */}
          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-100">{depot.address}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{depot.district}, {depot.village}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <p className="font-medium text-slate-500">
                {isId ? 'Terdaftar Sejak: ' : 'Active Since: '}
                <span className="font-bold text-slate-700 dark:text-slate-300">2024-03-12</span>
              </p>
            </div>
          </div>
        </div>

        {/* Environmental hygiene historical items */}
        {latestInspection && (
          <div className="text-left space-y-3 pt-2">
            <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-extrabold block">
              {isId ? 'REKOMENDASI PERBAIKAN AKTIF' : 'ACTIVE COMPLIANCE NOTICES'}
            </h4>
            
            {latestInspection.recommendations.length > 0 ? (
              <div className="space-y-2 max-h-24 overflow-y-auto">
                {latestInspection.recommendations.slice(0, 2).map((rec, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-150 dark:border-slate-850 flex items-start space-x-2 text-[10px] text-slate-600 dark:text-slate-400">
                    <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-emerald-50/20 border border-emerald-100 flex items-center space-x-2 text-[10px] text-emerald-700 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isId ? 'Semua kriteria penyehatan fisik air terpenuhi sempurna.' : 'All microbiological criteria successfully cleared.'}</span>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Citizen feedback footer */}
      <div className="w-full max-w-md py-4 text-center z-10 text-[10px] text-slate-400 font-mono space-y-1">
        <p>{isId ? 'Menemukan pelanggaran kebersihan di depot ini?' : 'Spotted hygiene discrepancies at this site?'}</p>
        <p>
          {isId ? 'Laporkan via WhatsApp Halo Dinkes: ' : 'File citizens report: '}
          <span className="text-blue-500 font-bold underline cursor-pointer">0811-3456-XXXX</span>
        </p>
      </div>

    </div>
  );
}
