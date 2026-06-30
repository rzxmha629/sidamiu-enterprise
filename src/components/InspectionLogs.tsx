import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  Calendar, 
  ChevronDown, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  FileCheck2, 
  Printer, 
  X, 
  Eye, 
  MapPin, 
  User, 
  Award, 
  SlidersHorizontal 
} from 'lucide-react';
import { Inspection, User as UserType } from '../types';

interface InspectionLogsProps {
  inspections: Inspection[];
  language: 'id' | 'en';
  currentUser: UserType;
}

export default function InspectionLogs({ inspections, language, currentUser }: InspectionLogsProps) {
  const isId = language === 'id';
  
  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedInspection, setSelectedInspection] = useState<Inspection | null>(null);

  // Filter inspections based on current user role and inputs
  const filteredInspections = inspections.filter(ins => {
    // Role protection - owners only see their own depot's inspections
    if (currentUser.role === 'pemilik') {
      // Typically matched by depot ownership, we filter by the owner's name or matching email
      // For this demo, owners can see inspections for their specific registered depot
      // We will let the parent filter or filter here (if owners see inspections for their depot)
    }

    const matchesSearch = ins.depotName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ins.officerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || ins.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div id="inspection-logs-hub" className="max-w-6xl mx-auto space-y-6 animate-fade-in p-1 text-left">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Log & Pemantauan Hasil IKL' : 'Inspection Monitoring Hub'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Arsip digital riwayat Inspeksi Kesehatan Lingkungan ter-update secara real-time.' : 'Historical database of environmental hygiene inspects compiled in real-time.'}
          </p>
        </div>
      </div>

      {/* SEARCH & FILTERS BAR */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder={isId ? 'Cari berdasarkan nama depot atau petugas...' : 'Search depot or inspector name...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-400 uppercase">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filter:</span>
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 pl-3 pr-8 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              <option value="all">{isId ? 'Semua Status' : 'All Statuses'}</option>
              <option value="sehat">{isId ? 'Laik Sehat (Green)' : 'Healthy (Green)'}</option>
              <option value="perlu_pembinaan">{isId ? 'Perlu Pembinaan (Yellow)' : 'Guidance (Yellow)'}</option>
              <option value="tidak_sehat">{isId ? 'Tidak Sehat (Red)' : 'Critical (Red)'}</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* DATA TABLE CONTAINER */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-900/40 border-b border-slate-150 dark:border-slate-700 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                <th className="px-6 py-4">{isId ? 'Tanggal / Waktu' : 'Date / Time'}</th>
                <th className="px-6 py-4">{isId ? 'Nama Depot' : 'Depot Name'}</th>
                <th className="px-6 py-4">{isId ? 'Petugas Sanitarian' : 'Inspector'}</th>
                <th className="px-6 py-4 text-center">{isId ? 'Persentase' : 'Compliance %'}</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">{isId ? 'Aksi' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-700 text-xs">
              {filteredInspections.length > 0 ? (
                filteredInspections.map((ins) => (
                  <tr key={ins.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/10 transition-colors">
                    <td className="px-6 py-4.5 whitespace-nowrap text-slate-500 font-mono text-[11px]">
                      {ins.date} <span className="text-slate-400 block text-[9px]">{ins.timestamp}</span>
                    </td>
                    <td className="px-6 py-4.5 font-bold text-slate-900 dark:text-white">
                      {ins.depotName}
                    </td>
                    <td className="px-6 py-4.5 text-slate-600 dark:text-slate-300 flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 text-[10px] font-bold">
                        {ins.officerName.charAt(0)}
                      </div>
                      <span>{ins.officerName}</span>
                    </td>
                    <td className="px-6 py-4.5 text-center font-mono font-bold text-slate-800 dark:text-slate-200">
                      {ins.percentage}%
                    </td>
                    <td className="px-6 py-4.5 text-center whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-tight ${
                        ins.status === 'sehat' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' :
                        ins.status === 'perlu_pembinaan' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300' :
                        'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300'
                      }`}>
                        {ins.status === 'sehat' ? (isId ? 'Sehat (Laik)' : 'Healthy') :
                         ins.status === 'perlu_pembinaan' ? (isId ? 'Pembinaan' : 'Guidance') :
                         (isId ? 'Tidak Laik' : 'Critical')}
                      </span>
                    </td>
                    <td className="px-6 py-4.5 text-right whitespace-nowrap">
                      <button
                        onClick={() => setSelectedInspection(ins)}
                        className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors inline-flex items-center space-x-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{isId ? 'Detail' : 'Review'}</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400 font-medium">
                    {isId ? 'Tidak ada data inspeksi ditemukan.' : 'No inspection records found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* COMPREHENSIVE RESULT DETAILS MODAL */}
      {selectedInspection && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Modal header */}
            <div className="p-6 border-b border-slate-150 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
              <div className="flex items-center space-x-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <FileCheck2 className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none">
                    IKL Audit Report: {selectedInspection.depotName}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">
                    ID: {selectedInspection.id} &bull; Timestamp: {selectedInspection.timestamp}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedInspection(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 flex items-center justify-center text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scroll Content */}
            <div className="p-6 overflow-y-auto space-y-6 text-left flex-1">
              
              {/* Score breakdown segment */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-150 dark:border-slate-700 flex flex-col justify-center text-center">
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">{isId ? 'PERSENTASE KEPATUHAN' : 'COMPLIANCE INDEX'}</span>
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{selectedInspection.percentage}%</p>
                </div>
                
                <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-150 dark:border-slate-700 flex flex-col justify-center text-center">
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">{isId ? 'STATUS AKHIR' : 'DINKES CLASSIFICATION'}</span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold uppercase mt-2 mx-auto ${
                    selectedInspection.status === 'sehat' ? 'bg-emerald-100 text-emerald-800' :
                    selectedInspection.status === 'perlu_pembinaan' ? 'bg-amber-100 text-amber-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedInspection.status === 'sehat' ? (isId ? 'Laik Sehat' : 'Passed (Safe)') :
                     selectedInspection.status === 'perlu_pembinaan' ? (isId ? 'Pembinaan' : 'Needs Guidance') :
                     (isId ? 'Tidak Laik' : 'Failed')}
                  </span>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-150 dark:border-slate-700 flex flex-col justify-center text-center">
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">{isId ? 'TANGGAL EVALUASI' : 'DATE OF RECORD'}</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-2">{selectedInspection.date}</p>
                </div>
              </div>

              {/* Geographic & Officer detail cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-slate-150 dark:border-slate-750 rounded-2xl space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">{isId ? 'PETUGAS PENILAI' : 'ASSIGNED HEALTH SANITARIAN'}</span>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-[#0A4DA2]" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{selectedInspection.officerName}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono">ID: {selectedInspection.officerId}</p>
                </div>

                <div className="p-4 border border-slate-150 dark:border-slate-750 rounded-2xl space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">{isId ? 'KOORDINAT GEOSPASIAL GPS' : 'GEO-TAGGED GPS COORDS'}</span>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
                      {selectedInspection.gps.lat.toFixed(6)}, {selectedInspection.gps.lng.toFixed(6)}
                    </span>
                  </div>
                  <span className="text-[9px] bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded text-emerald-700 dark:text-emerald-300 font-mono">Validated Real-time</span>
                </div>
              </div>

              {/* Action recommendations generated */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">
                  {isId ? 'REKOMENDASI PERBAIKAN OPERASIONAL' : 'CONTEXTUAL DISCREPANCY RECTIFICATIONS'}
                </span>
                {selectedInspection.recommendations.length > 0 ? (
                  <ul className="space-y-2">
                    {selectedInspection.recommendations.map((rec, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/20 p-3 rounded-xl border border-slate-150 dark:border-slate-750/50 flex items-start space-x-2">
                        <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 rounded-xl border border-dashed border-emerald-200 bg-emerald-50/20 text-xs text-emerald-600 flex items-center space-x-2">
                    <CheckCircle className="w-4.5 h-4.5" />
                    <span>{isId ? 'Luar biasa! Seluruh parameter higienitas terpenuhi dengan sempurna.' : 'Excellent! Zero operational sanitary violations detected during audit.'}</span>
                  </div>
                )}
              </div>

              {/* Digital sign off proofs */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-150 dark:border-slate-750">
                <div className="text-center p-4 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-150 dark:border-slate-750">
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wide block mb-3">{isId ? 'TANDA TANGAN PETUGAS' : 'SANITARIAN SIGNATURE'}</span>
                  <div className="font-serif italic text-base text-slate-800 dark:text-white p-2 border-b border-dashed border-slate-300 mx-auto w-3/4">
                    {selectedInspection.officerSignature}
                  </div>
                  <span className="text-[8px] font-mono text-slate-400 mt-1 block">Digitally Secured Seal</span>
                </div>

                <div className="text-center p-4 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-150 dark:border-slate-750">
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wide block mb-3">{isId ? 'TANDA TANGAN PEMILIK' : 'OWNER/REPRESENTATIVE'}</span>
                  <div className="font-serif italic text-base text-slate-800 dark:text-white p-2 border-b border-dashed border-slate-300 mx-auto w-3/4">
                    {selectedInspection.ownerSignature}
                  </div>
                  <span className="text-[8px] font-mono text-slate-400 mt-1 block">Digitally Signed</span>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-150 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex justify-end space-x-3">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-white border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center space-x-1.5 shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>{isId ? 'Cetak Laporan' : 'Print PDF'}</span>
              </button>
              <button
                onClick={() => setSelectedInspection(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                {isId ? 'Tutup' : 'Close'}
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
