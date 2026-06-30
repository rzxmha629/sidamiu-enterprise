import React from 'react';
import { 
  LayoutDashboard, 
  Database, 
  MapPin, 
  Users, 
  HelpCircle, 
  FileText, 
  Compass, 
  FileCheck2, 
  ShieldAlert, 
  Calendar, 
  QrCode, 
  Award, 
  Settings,
  X,
  Droplet,
  LogOut,
  FlameKindling
} from 'lucide-react';
import { Role } from '../types';

interface SidebarProps {
  currentRole: Role;
  activeView: string;
  setActiveView: (view: string) => void;
  language: 'id' | 'en';
  onLogout: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function Sidebar({
  currentRole,
  activeView,
  setActiveView,
  language,
  onLogout,
  mobileOpen,
  setMobileOpen
}: SidebarProps) {
  const isId = language === 'id';

  // Define menus for each role
  const getMenuItems = () => {
    switch (currentRole) {
      case 'admin':
        return [
          { id: 'dashboard', label: isId ? 'Dasbor Utama' : 'Main Dashboard', icon: LayoutDashboard },
          { id: 'depot-master', label: isId ? 'Master Depot' : 'Master Depots', icon: Database },
          { id: 'gis-map', label: isId ? 'Peta Geospasial' : 'GIS Mapping', icon: Compass },
          { id: 'inspection-monitoring', label: isId ? 'Pemantauan IKL' : 'Inspection Logs', icon: FileText },
          { id: 'questions-master', label: isId ? 'Kuesioner IKL' : 'IKL Questions', icon: HelpCircle },
          { id: 'reports', label: isId ? 'Laporan & Ekspor' : 'Reports & Export', icon: FileCheck2 },
          { id: 'audit-trail', label: isId ? 'Jejak Audit' : 'Audit Trail', icon: ShieldAlert },
        ];
      case 'petugas':
        return [
          { id: 'dashboard', label: isId ? 'Dasbor Petugas' : 'Officer Dashboard', icon: LayoutDashboard },
          { id: 'ikl-form', label: isId ? 'Formulir IKL' : 'New Inspection', icon: FileCheck2 },
          { id: 'depot-master', label: isId ? 'Daftar Depot' : 'Depot List', icon: Database },
          { id: 'inspection-monitoring', label: isId ? 'Riwayat Inspeksi' : 'My History', icon: FileText },
          { id: 'petugas-calendar', label: isId ? 'Jadwal & Agenda' : 'Inspection Agenda', icon: Calendar },
        ];
      case 'pemilik':
        return [
          { id: 'dashboard', label: isId ? 'Dasbor Pemilik' : 'Owner Overview', icon: LayoutDashboard },
          { id: 'inspection-monitoring', label: isId ? 'Hasil & Rekomendasi' : 'Inspections & Tips', icon: FileText },
          { id: 'certificate', label: isId ? 'Sertifikat IKL' : 'IKL Certificates', icon: Award },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  const sidebarContent = (
    <div id="sidebar-wrapper" className="h-full flex flex-col bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-r border-slate-200/60 dark:border-slate-800/80 transition-all">
      
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200/60 dark:border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0A4DA2] to-[#00C6FF] flex items-center justify-center shadow-md shadow-blue-500/20">
            <Droplet className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#0A4DA2] to-slate-800 dark:from-[#00C6FF] dark:to-slate-200 uppercase">SIDAMIU</span>
            <p className="text-[8px] font-mono tracking-widest text-blue-600 dark:text-cyan-400 uppercase leading-none -mt-0.5">HEALTH TECH</p>
          </div>
        </div>
        {mobileOpen && (
          <button 
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Role Badge Panel */}
      <div className="px-6 py-4 border-b border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
        <span className="text-[9px] font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase block mb-1">
          {isId ? 'HAK AKSES AKTIF' : 'ACTIVE PRIVILEGE'}
        </span>
        <div className="flex items-center space-x-2">
          <span className={`w-2 h-2 rounded-full ${
            currentRole === 'admin' ? 'bg-[#0A4DA2]' : currentRole === 'petugas' ? 'bg-cyan-500' : 'bg-emerald-500'
          }`} />
          <span className="text-xs font-bold tracking-tight text-slate-700 dark:text-slate-300 uppercase font-sans">
            {currentRole === 'admin' ? (isId ? 'ADMIN KOTA' : 'CITY ADMIN') : currentRole === 'petugas' ? (isId ? 'PETUGAS SANITARIAN' : 'SANITARIAN') : (isId ? 'PEMILIK DEPOT' : 'DEPOT OPERATOR')}
          </span>
        </div>
      </div>

      {/* Menu Navigation */}
      <nav id="sidebar-nav" className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                if (mobileOpen) setMobileOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                isActive 
                  ? 'bg-blue-50 text-[#0A4DA2] dark:bg-blue-950/40 dark:text-blue-300 shadow-sm border border-blue-100/30 dark:border-blue-900/40' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#0A4DA2] dark:text-blue-300' : 'text-slate-400 dark:text-slate-500'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer: Server Status Card */}
      <div className="p-4 border-t border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30">
        <div className="p-4 bg-gradient-to-br from-[#0A4DA2] to-[#1976D2] rounded-2xl text-white shadow-md shadow-blue-500/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium opacity-85 uppercase tracking-wider">{isId ? 'STATUS SERVER' : 'SERVER STATUS'}</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold font-sans">{isId ? 'Sistem Normal' : 'System Normal'}</h4>
            <button 
              onClick={onLogout}
              className="text-white/70 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              title={isId ? 'Keluar' : 'Logout'}
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-green-400 w-full animate-pulse"></div>
          </div>
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Left column) */}
      <aside className="hidden md:block w-64 h-screen sticky top-0 flex-shrink-0 shadow-lg">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Menu Drawer Content */}
          <div className="relative w-64 max-w-xs h-full flex flex-col bg-slate-900 shadow-2xl z-50">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
