import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  CheckCircle, 
  Clock, 
  Activity, 
  ChevronRight, 
  ArrowRight, 
  FileCheck2, 
  AlertCircle,
  TrendingUp,
  Award
} from 'lucide-react';
import { Depot, Inspection } from '../types';

interface PetugasDashboardProps {
  depots: Depot[];
  inspections: Inspection[];
  language: 'id' | 'en';
  activeOfficerId: string;
  onStartInspection: (depotId: string) => void;
  onNavigateToView: (view: string) => void;
}

export default function PetugasDashboard({
  depots,
  inspections,
  language,
  activeOfficerId,
  onStartInspection,
  onNavigateToView
}: PetugasDashboardProps) {
  const isId = language === 'id';
  const [selectedDay, setSelectedDay] = useState<number>(28); // Today is 28th

  // Custom targets for this officer (e.g. user_petugas_1: Budi Santoso)
  const myInspections = inspections.filter(ins => ins.officerId === activeOfficerId);
  
  // Calculate stats
  const totalMyCompleted = myInspections.length;
  const averageMyScore = Math.round(
    myInspections.reduce((acc, ins) => acc + ins.score, 0) / (myInspections.length || 1)
  );

  // Today's scheduled targets
  const todayTargets = [
    { id: 'depot_03', name: 'Depot Banyu Adem', address: 'Jl. Bronggalan II No. 8', time: '09:00', status: 'completed' },
    { id: 'depot_04', name: 'Depot Sumber Segar', address: 'Jl. Pacar Kembang No. 102', time: '11:00', status: 'completed' },
    { id: 'depot_02', name: 'Depot Aqualife', address: 'Jl. Karang Menur Timur No. 12', time: '14:30', status: 'pending' },
  ];

  // Nearby depots that officer might inspect
  const nearbyDepots = depots.filter(d => d.district === 'Kecamatan Tambaksari' || d.district === 'Kecamatan Gubeng').slice(0, 3);

  // Calendar render details
  const daysInMonth = 30;
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Days with scheduled inspections
  const scheduleDays = [5, 10, 15, 18, 20, 28];

  return (
    <div id="petugas-dashboard" className="space-y-8 animate-fade-in p-1">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Dasbor Lapangan Sanitarian' : 'Sanitarian Field Dashboard'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Kelola jadwal, lakukan inspeksi IKL digital, dan laporkan kelayakan real-time.' : 'Organize calendar targets, launch digital IKL audits, and report real-time compliance.'}
          </p>
        </div>
        
        <button 
          onClick={() => onNavigateToView('ikl-form')}
          className="px-4 py-2.5 rounded-xl bg-[#0A4DA2] hover:bg-[#1976D2] text-white text-xs font-semibold tracking-wide shadow-md shadow-blue-900/10 transition-all flex items-center space-x-2 self-start"
        >
          <FileCheck2 className="w-4 h-4" />
          <span>{isId ? 'Isi Formulir IKL Digital' : 'Open Digital IKL Form'}</span>
        </button>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Today's Target */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'TARGET HARI INI' : 'TODAY\'S TARGETS'}</span>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">3</p>
            <p className="text-[10px] text-slate-500 font-medium">
              {isId ? '2 Selesai, 1 Tertunda' : '2 Done, 1 Pending'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2: Completed Inspections */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'SAYA SELESAIKAN' : 'MY AUDITS DONE'}</span>
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{totalMyCompleted}</p>
            <p className="text-[10px] text-slate-500 font-medium">
              {isId ? 'Bulan Juni' : 'June performance period'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3: Average Score */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'RATA-RATA SKOR IKL' : 'MY AVG IKL SCORE'}</span>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">{averageMyScore || 82}%</p>
            <p className="text-[10px] text-slate-500 font-medium">
              {isId ? 'Standar Kemenkes sehat &ge; 80%' : 'Healthy threshold &ge; 80%'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#0A4DA2]/5 dark:bg-blue-950/40 text-[#0A4DA2] dark:text-blue-400 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 4: Progress Bar */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center w-full">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'KEMAJUAN AGENDA' : 'MONTHLY RATIO'}</span>
            <span className="text-xs font-bold text-[#0A4DA2] dark:text-blue-400">67%</span>
          </div>
          <div className="space-y-2 mt-2">
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#0A4DA2] to-[#00C6FF] rounded-full w-2/3" />
            </div>
            <p className="text-[9px] font-mono text-slate-400">{isId ? '6 dari 9 Depot dikunjungi' : '6 of 9 target depots visited'}</p>
          </div>
        </div>

      </div>

      {/* MID SECTION: SCHEDULE AGENDA & INSPECTION TRIGGER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Schedule & Interactive Calendar (Left: 7/12 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700">
            <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
              {isId ? 'Kalender Pengawasan Sanitarian' : 'Sanitarian Inspection Planner'}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Pilih tanggal untuk memetakan agenda kunjungan lapangan.' : 'Select a date to outline scheduled physical inspections.'}
            </p>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Calendar Widget (7/12 of internal grid) */}
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Juni 2026</span>
                <span className="text-[10px] font-mono text-slate-400">{isId ? 'Sen - Min' : 'Mon - Sun'}</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {/* Empty buffer for calendar start offset */}
                {Array.from({ length: 0 }).map((_, i) => (
                  <div key={i} />
                ))}
                {calendarDays.map((day) => {
                  const hasSchedule = scheduleDays.includes(day);
                  const isToday = day === 28;
                  const isSelected = selectedDay === day;
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`h-8 rounded-lg text-xs font-semibold flex flex-col items-center justify-center relative transition-all ${
                        isToday ? 'border border-blue-500 font-bold' : ''
                      } ${
                        isSelected 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <span>{day}</span>
                      {hasSchedule && !isSelected && (
                        <span className="absolute bottom-1 w-1 h-1 rounded-full bg-blue-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target List on Selected Day (5/12 of internal grid) */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-400 uppercase">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>{isId ? `Agenda Tgl ${selectedDay}` : `Agenda June ${selectedDay}`}</span>
              </div>
              
              <div className="space-y-3">
                {selectedDay === 28 ? (
                  todayTargets.map((tg) => (
                    <div 
                      key={tg.id}
                      className="p-3 rounded-xl border border-slate-150 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-left relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight truncate max-w-[110px]">{tg.name}</span>
                        <span className="text-[9px] font-mono font-bold text-slate-400">{tg.time}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">{tg.address}</p>
                      
                      {/* Action status */}
                      <div className="mt-2 flex items-center justify-between">
                        <span className={`text-[9px] font-mono font-bold uppercase ${
                          tg.status === 'completed' ? 'text-emerald-600' : 'text-amber-500 animate-pulse'
                        }`}>
                          {tg.status === 'completed' ? (isId ? 'Selesai' : 'Done') : (isId ? 'Tertunda' : 'Pending')}
                        </span>
                        {tg.status === 'pending' && (
                          <button 
                            onClick={() => onStartInspection(tg.id)}
                            className="bg-[#0A4DA2] text-white px-2.5 py-1 rounded text-[10px] font-bold hover:bg-[#1976D2] transition-colors flex items-center space-x-1"
                          >
                            <span>{isId ? 'Periksa' : 'Audit'}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-40 flex flex-col items-center justify-center text-center p-4 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/20">
                    <AlertCircle className="w-8 h-8 text-slate-300 mb-2" />
                    <p className="text-xs text-slate-400">{isId ? 'Tidak ada agenda kunjungan.' : 'No schedules mapped.'}</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-center">
            <span className="text-slate-400 font-mono text-[9px]">
              {isId ? 'Hubungi Admin Dinkes untuk mengajukan cuti/perubahan agenda.' : 'Coordinate with Health Admin for calendar re-mapping.'}
            </span>
          </div>
        </div>

        {/* Nearby Depot Launcher list (Right: 5/12 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-slate-150 dark:border-slate-700">
            <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
              {isId ? 'Depot Terdekat di Wilayah Tugas' : 'Nearby Unaudited Depots'}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Klik periksa untuk memulai pengisian IKL secara instan.' : 'Tap audit to load pre-filled Environmental Health forms.'}
            </p>
          </div>

          <div className="p-6 space-y-3 flex-1">
            {nearbyDepots.map((dp, idx) => {
              const distances = ['1.2 km', '2.8 km', '4.5 km'];
              return (
                <div 
                  key={dp.id}
                  className="p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-900 bg-white dark:bg-slate-800 shadow-xs flex items-center justify-between"
                >
                  <div className="text-left truncate max-w-[180px]">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate">{dp.name}</span>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">{dp.address}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-[9px] font-mono text-[#0A4DA2] dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-1.5 py-0.5 rounded-md flex items-center space-x-0.5">
                        <MapPin className="w-2.5 h-2.5" />
                        <span>{distances[idx]}</span>
                      </span>
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md font-bold uppercase ${
                        dp.status === 'sehat' ? 'bg-emerald-50 text-emerald-700' : dp.status === 'perlu_pembinaan' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {dp.status === 'sehat' ? (isId ? 'Sehat' : 'Healthy') : dp.status === 'perlu_pembinaan' ? (isId ? 'Binaan' : 'Guidance') : (isId ? 'Teguran' : 'Danger')}
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => onStartInspection(dp.id)}
                    className="bg-[#0A4DA2] hover:bg-[#1976D2] text-white p-2 rounded-xl transition-all shadow-xs"
                    title={isId ? 'Mulai Inspeksi IKL' : 'Launch Audit Form'}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-center">
            <button onClick={() => onNavigateToView('depot-master')} className="text-xs text-[#0A4DA2] dark:text-blue-400 font-bold hover:underline inline-flex items-center space-x-1">
              <span>{isId ? 'Lihat Semua Depot' : 'View Master Depot Database'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
