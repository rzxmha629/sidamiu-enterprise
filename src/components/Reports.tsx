import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  FileSpreadsheet, 
  Download, 
  Printer, 
  Calendar, 
  Filter, 
  ChevronDown, 
  CheckCircle,
  Database,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { Depot, Inspection } from '../types';

interface ReportsProps {
  depots: Depot[];
  inspections: Inspection[];
  language: 'id' | 'en';
  onAddAuditLog: (action: string, details: string) => void;
}

export default function Reports({
  depots,
  inspections,
  language,
  onAddAuditLog
}: ReportsProps) {
  const isId = language === 'id';

  // State
  const [district, setDistrict] = useState('all');
  const [status, setStatus] = useState('all');
  const [format, setFormat] = useState<'xlsx' | 'pdf' | 'csv'>('xlsx');
  const [exporting, setExporting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Statistics summaries
  const totalDepots = depots.length;
  const healthyCount = depots.filter(d => d.status === 'sehat').length;
  const guidanceCount = depots.filter(d => d.status === 'perlu_pembinaan').length;
  const unhealthyCount = depots.filter(d => d.status === 'tidak_sehat').length;

  const handleExport = (e: React.FormEvent) => {
    e.preventDefault();
    setExporting(true);

    const formatLabel = format.toUpperCase();
    const details = isId 
      ? `Mengekspor rekapitulasi data depot air minum (Format ${formatLabel})` 
      : `Exported water depot records summary (Format ${formatLabel})`;

    setTimeout(() => {
      onAddAuditLog('EXPORT', details);
      setExporting(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  // Previous export reports log mock database
  const exportHistory = [
    { name: 'rekapitulasi_ikl_surabaya_juni.xlsx', type: 'EXCEL', size: '42 KB', date: '2026-06-25 14:30', user: 'Dr. Hendra Saputra' },
    { name: 'daftar_depot_tidak_laik_tegalsari.pdf', type: 'PDF', size: '128 KB', date: '2026-06-20 09:12', user: 'Dr. Hendra Saputra' },
    { name: 'raw_audit_trail_log_q2.csv', type: 'CSV', size: '14 KB', date: '2026-06-18 11:45', user: 'Budi Santoso, S.KM' }
  ];

  return (
    <div id="reports-export-console" className="max-w-4xl mx-auto space-y-6 animate-fade-in p-1">
      
      {/* Toast alert popup */}
      {showToast && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-600 border border-emerald-500 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-3 animate-slide-up">
          <CheckCircle className="w-5 h-5 text-white animate-bounce" />
          <div className="text-left">
            <span className="text-xs font-bold block">{isId ? 'Ekspor Berhasil Selesai!' : 'Export Completed Successfully!'}</span>
            <span className="text-[10px] text-emerald-100 font-mono mt-0.5">{isId ? 'File berhasil diunduh ke folder Downloads.' : 'Report successfully downloaded to your computer.'}</span>
          </div>
        </div>
      )}

      {/* Header section */}
      <div className="flex items-center space-x-3.5 pb-2">
        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <FileSpreadsheet className="w-5.5 h-5.5" />
        </div>
        <div className="text-left">
          <h1 className="text-xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Konsol Ekspor & Pelaporan Dinas' : 'Regional Analytics & Reporting'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Generate rekapitulasi data kelayakan, IKL, dan cetak sertifikat legalitas.' : 'Generate compliance matrices, spreadsheet logs, and official health decals.'}
          </p>
        </div>
      </div>

      {/* THREE KPI STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
        <div className="p-4.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm">
          <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'RASIO DEPOT SEHAT' : 'COMPLIANCE PERCENTAGE'}</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {Math.round((healthyCount / totalDepots) * 100)}%
          </p>
          <p className="text-[10px] text-slate-400 mt-1">{healthyCount} {isId ? 'dari' : 'out of'} {totalDepots} {isId ? 'depot terdaftar' : 'total depots'}</p>
        </div>
        <div className="p-4.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm">
          <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'TOTAL INSPEKSI TERCATAT' : 'COMPLETED INSPECTION INDEX'}</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {inspections.length}
          </p>
          <p className="text-[10px] text-slate-400 mt-1">{isId ? 'Digital IKL terdokumentasi' : 'Digital environmental reports logged'}</p>
        </div>
        <div className="p-4.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm">
          <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">{isId ? 'STATUS KEPATUHAN KOTA' : 'METRIC HIGHLIGHT'}</span>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            {isId ? 'BAIK (OPTIMAL)' : 'OPTIMAL (SAFE)'}
          </p>
          <p className="text-[10px] text-slate-400 mt-1">&lt; 8% {isId ? 'kategori kritis merah' : 'red-level warning ratio'}</p>
        </div>
      </div>

      {/* TWO COLUMNS: CONFIG FORM & RECENT DOWNLOADS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Export configurations form (Left: 7/12 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden text-left">
          <div className="p-5 border-b border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
            <h3 className="font-sans font-bold text-base text-slate-800 dark:text-white leading-none">
              {isId ? 'Parameter Penyusunan Laporan' : 'Configure Export Metrics'}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Sesuaikan wilayah, status, dan jenis format unduhan.' : 'Specify regional parameters and file standards.'}
            </p>
          </div>

          <form onSubmit={handleExport} className="p-6 space-y-4">
            
            {/* Region select */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Cakupan Wilayah Kecamatan' : 'Regional District Coverage'}</label>
              <div className="relative">
                <select 
                  value={district} 
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none text-slate-700 dark:text-slate-300 font-bold"
                >
                  <option value="all">{isId ? 'Seluruh Kecamatan (Semua)' : 'All Districts (Default)'}</option>
                  <option value="Kecamatan Gubeng">Kecamatan Gubeng</option>
                  <option value="Kecamatan Tambaksari">Kecamatan Tambaksari</option>
                  <option value="Kecamatan Tegalsari">Kecamatan Tegalsari</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Status select */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Kelayakan Status Depot' : 'Compliance Filter'}</label>
              <div className="relative">
                <select 
                  value={status} 
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none text-slate-700 dark:text-slate-300 font-bold"
                >
                  <option value="all">{isId ? 'Seluruh Status (Sehat, Pembinaan & Teguran)' : 'All Classes'}</option>
                  <option value="sehat">{isId ? 'Sehat (Laik Minum)' : 'Passed (Healthy)'}</option>
                  <option value="perlu_pembinaan">{isId ? 'Perlu Pembinaan' : 'Needs Guidance'}</option>
                  <option value="tidak_sehat">{isId ? 'Tidak Sehat (Kritis)' : 'Unhealthy / Critical'}</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Date range pref */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Mulai Tanggal' : 'Starting date'}</label>
                <input 
                  type="date" 
                  defaultValue="2026-05-01"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Sampai Tanggal' : 'Ending date'}</label>
                <input 
                  type="date" 
                  defaultValue="2026-06-28"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
                />
              </div>
            </div>

            {/* Format choice radio buttons */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-2">{isId ? 'Standar Format Dokumen' : 'File standard format'}</label>
              <div className="grid grid-cols-3 gap-3.5">
                <label className={`border rounded-xl p-3 flex flex-col items-center justify-center space-y-1.5 cursor-pointer hover:border-blue-300 transition-all ${
                  format === 'xlsx' ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900' : 'border-slate-200/60 dark:border-slate-700'
                }`}>
                  <input 
                    type="radio" 
                    name="format" 
                    value="xlsx" 
                    checked={format === 'xlsx'}
                    onChange={() => setFormat('xlsx')}
                    className="sr-only"
                  />
                  <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                  <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-slate-200">EXCEL (.XLSX)</span>
                </label>

                <label className={`border rounded-xl p-3 flex flex-col items-center justify-center space-y-1.5 cursor-pointer hover:border-blue-300 transition-all ${
                  format === 'pdf' ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900' : 'border-slate-200/60 dark:border-slate-700'
                }`}>
                  <input 
                    type="radio" 
                    name="format" 
                    value="pdf" 
                    checked={format === 'pdf'}
                    onChange={() => setFormat('pdf')}
                    className="sr-only"
                  />
                  <FileText className="w-5 h-5 text-red-500" />
                  <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-slate-200">PDF REPORT</span>
                </label>

                <label className={`border rounded-xl p-3 flex flex-col items-center justify-center space-y-1.5 cursor-pointer hover:border-blue-300 transition-all ${
                  format === 'csv' ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900' : 'border-slate-200/60 dark:border-slate-700'
                }`}>
                  <input 
                    type="radio" 
                    name="format" 
                    value="csv" 
                    checked={format === 'csv'}
                    onChange={() => setFormat('csv')}
                    className="sr-only"
                  />
                  <Database className="w-5 h-5 text-blue-500" />
                  <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-slate-200">CSV DATA</span>
                </label>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={exporting}
              className="w-full bg-[#0A4DA2] hover:bg-[#1976D2] text-white py-3 rounded-xl text-xs font-bold tracking-wide shadow-md shadow-blue-900/10 hover:shadow-lg transition-all flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4 animate-bounce" />
              <span>{exporting ? (isId ? 'Menyusun Laporan...' : 'Compiling reports...') : (isId ? 'Ekspor Rekapitulasi Sekarang' : 'Generate Export Summary')}</span>
            </button>

          </form>
        </div>

        {/* Previous downloads log tracker (Right: 5/12 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between text-left">
          <div className="p-5 border-b border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
            <h3 className="font-sans font-bold text-base text-slate-800 dark:text-white leading-none">
              {isId ? 'Arsip Ekspor Terakhir' : 'Export Logs Registry'}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {isId ? 'Daftar dokumen rekapitulasi yang baru diunduh.' : 'Historical records of exported sheets.'}
            </p>
          </div>

          <div className="p-5 space-y-4 flex-1">
            {exportHistory.map((hist, idx) => (
              <div 
                key={idx} 
                className="p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-900 transition-all space-y-1.5"
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[150px]">{hist.name}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-750 text-[8px] font-mono font-bold text-slate-500">
                    {hist.type}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                  <span>Size: {hist.size} &bull; {hist.user}</span>
                  <span>{hist.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-center flex items-center justify-center space-x-1.5 px-6">
            <Info className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400 font-mono text-[9px]">
              {isId ? 'Semua ekspor tercatat dalam log audit demi keamanan dinkes.' : 'All report queries are recorded under regional security laws.'}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
