import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  User, 
  Activity, 
  Info, 
  ChevronDown,
  Terminal,
  Clock
} from 'lucide-react';
import { AuditLog } from '../types';

interface AuditTrailProps {
  auditLogs: AuditLog[];
  language: 'id' | 'en';
  onClearLogs?: () => void;
}

export default function AuditTrail({
  auditLogs,
  language,
  onClearLogs
}: AuditTrailProps) {
  const isId = language === 'id';

  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  // Filter logs logic
  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = 
      log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ip.includes(searchTerm);
    
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;

    return matchesSearch && matchesAction;
  });

  return (
    <div id="audit-trail-sec" className="max-w-5xl mx-auto space-y-6 animate-fade-in p-1">
      
      {/* Header action row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5 text-left">
          <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-emerald-500 shadow-lg">
            <ShieldCheck className="w-5.5 h-5.5" />
          </div>
          <div>
            <h1 className="text-xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isId ? 'Log Jejak Audit & Keamanan' : 'Security Audit Trail Ledger'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isId ? 'Rekam jejak otentikasi, modul CRUD, serta aktivitas ekspor data Dinas Kota.' : 'Immutable security tracker documenting admin logs, login sessions, and data updates.'}
            </p>
          </div>
        </div>

        {/* Clear/Export triggers */}
        <div className="flex space-x-2.5 self-start">
          <button 
            onClick={() => window.print()}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-slate-700 dark:text-slate-300 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{isId ? 'Unduh Log Raw' : 'Export Logs'}</span>
          </button>
        </div>
      </div>

      {/* FILTER PANEL */}
      <div className="bg-white dark:bg-slate-800 p-4.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        {/* Search */}
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={isId ? 'Cari jejak audit berdasarkan nama user, rincian, IP...' : 'Search logs by officer, action, client IP...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2.5 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Action Type filter */}
        <div className="w-full md:w-52 relative">
          <select 
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none text-slate-700 dark:text-slate-300 font-bold"
          >
            <option value="all">{isId ? 'Semua Jenis Aktivitas' : 'All Action Scopes'}</option>
            <option value="LOGIN">LOGIN</option>
            <option value="CREATE">CREATE (INSERT)</option>
            <option value="UPDATE">UPDATE</option>
            <option value="DELETE">DELETE</option>
            <option value="EXPORT">EXPORT</option>
          </select>
          <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* SECURE TERMINAL TABLE */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-150 dark:border-slate-700 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                <th className="p-4 pl-6">{isId ? 'Timestamp Jejak' : 'Event Timestamp'}</th>
                <th className="p-4">{isId ? 'Petugas / Operator' : 'User profile'}</th>
                <th className="p-4 text-center">{isId ? 'Kategori Aksi' : 'Action code'}</th>
                <th className="p-4">{isId ? 'Uraian Kronologis Detail' : 'Chronological Details'}</th>
                <th className="p-4 pr-6 text-right">Client IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-700 text-xs font-mono text-slate-700 dark:text-slate-300">
              {filteredLogs.map((log) => {
                
                // Color schemes for action tags
                let actionColor = 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
                if (log.action === 'LOGIN') actionColor = 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300';
                else if (log.action === 'CREATE') actionColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
                else if (log.action === 'UPDATE') actionColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';
                else if (log.action === 'DELETE') actionColor = 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300';
                else if (log.action === 'EXPORT') actionColor = 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300';

                return (
                  <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-all">
                    
                    {/* Timestamp */}
                    <td className="p-4 pl-6 text-slate-400">
                      <div className="flex items-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{log.timestamp}</span>
                      </div>
                    </td>

                    {/* Operator Name */}
                    <td className="p-4 font-semibold text-slate-800 dark:text-slate-100">
                      <div className="flex items-center space-x-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>{log.userName}</span>
                      </div>
                    </td>

                    {/* Action category tag */}
                    <td className="p-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${actionColor}`}>
                        {log.action}
                      </span>
                    </td>

                    {/* Details explanation */}
                    <td className="p-4 text-left font-sans text-xs text-slate-600 dark:text-slate-300 max-w-[320px] truncate" title={log.details}>
                      {log.details}
                    </td>

                    {/* Client IP address */}
                    <td className="p-4 pr-6 text-right text-slate-400">
                      {log.ip}
                    </td>

                  </tr>
                );
              })}

              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center p-12 text-slate-400 font-sans">
                    {isId ? 'Tidak menemukan log jejak audit yang cocok.' : 'No audit trail logs matching requirements.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
