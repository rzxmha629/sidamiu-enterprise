import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';
import { useDepot } from './hooks/useDepot';
import { useInspection } from './hooks/useInspection';
import { auditService } from './services/audit.service';
import LandingPage from './components/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import PetugasDashboardPage from './pages/PetugasDashboardPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import DepotMasterPage from './pages/DepotMasterPage';
import DigitalIKLFormPage from './pages/DigitalIKLFormPage';
import GISMapPage from './pages/GISMapPage';
import ReportsPage from './pages/ReportsPage';
import AuditTrailPage from './pages/AuditTrailPage';
import QuestionsMasterPage from './pages/QuestionsMasterPage';
import InspectionLogsPage from './pages/InspectionLogsPage';
import type { AuditLog } from './types';

type View = 'landing' | 'login' | 'dashboard' | 'depot-master' | 'ikl-form' | 'gis-map' | 'reports' | 'audit-trail' | 'questions-master' | 'inspection-monitoring';

function AppContent() {
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { language, setLanguage, isId } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { depots } = useDepot();
  const { inspections } = useInspection();
  
  const [currentView, setCurrentView] = useState<View>('landing');
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  React.useEffect(() => {
    const fetchLogs = async () => {
      try {
        const logs = await auditService.getAll();
        setAuditLogs(logs);
      } catch (error) {
        console.error('Failed to fetch audit logs:', error);
      }
    };
    if (isAuthenticated) {
      fetchLogs();
    }
  }, [isAuthenticated]);

  const handleAddAuditLog = async (action: 'LOGIN' | 'CREATE' | 'UPDATE' | 'DELETE' | 'EXPORT' | 'INSPECT', details: string) => {
    const newLog: AuditLog = {
      id: `log_${Date.now()}`,
      userId: user?.id || 'visitor',
      userName: user?.name || 'Visitor / Guest',
      role: user?.role || 'pemilik',
      action,
      details,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ip: '192.168.1.' + Math.floor(Math.random() * 254 + 1)
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  if (authLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  // Not authenticated - show landing or login
  if (!isAuthenticated) {
    if (currentView === 'login') {
      return <LoginPage />;
    }
    return (
      <LandingPage
        language={language}
        setLanguage={setLanguage}
        onNavigate={(view) => {
          if (view === 'login') {
            setCurrentView('login');
          } else if (view === 'dashboard') {
            // Demo login as admin
            setCurrentView('dashboard');
          }
        }}
        onQuickRoleLogin={(role) => {
          setCurrentView('dashboard');
        }}
      />
    );
  }

  // Authenticated - show main app
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        if (user?.role === 'admin') {
          return <AdminDashboardPage />;
        } else if (user?.role === 'petugas') {
          return <PetugasDashboardPage />;
        } else {
          return <OwnerDashboardPage />;
        }
      case 'depot-master':
        return <DepotMasterPage />;
      case 'ikl-form':
        return <DigitalIKLFormPage />;
      case 'gis-map':
        return <GISMapPage />;
      case 'reports':
        return <ReportsPage />;
      case 'audit-trail':
        return <AuditTrailPage />;
      case 'questions-master':
        return <QuestionsMasterPage />;
      case 'inspection-monitoring':
        return <InspectionLogsPage />;
      default:
        return <AdminDashboardPage />;
    }
  };

  return (
    <div className={`min-h-screen flex ${theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-[#F8FAFC] text-slate-800'}`}>
      {/* Sidebar */}
      <div className="hidden md:block w-64 h-screen sticky top-0 flex-shrink-0 shadow-lg">
        <div className="h-full flex flex-col bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-r border-slate-200/60 dark:border-slate-800/80">
          {/* Brand */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0A4DA2] to-[#00C6FF] flex items-center justify-center shadow-md shadow-blue-500/20">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" />
                </svg>
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight uppercase">SIDAMIU</span>
                <p className="text-[8px] font-mono tracking-widest text-blue-600 dark:text-cyan-400 uppercase leading-none -mt-0.5">HEALTH TECH</p>
              </div>
            </div>
          </div>

          {/* Role Badge */}
          <div className="px-6 py-4 border-b border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
            <span className="text-[9px] font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase block mb-1">
              {isId ? 'HAK AKSES AKTIF' : 'ACTIVE PRIVILEGE'}
            </span>
            <div className="flex items-center space-x-2">
              <span className={`w-2 h-2 rounded-full ${
                user?.role === 'admin' ? 'bg-[#0A4DA2]' : user?.role === 'petugas' ? 'bg-cyan-500' : 'bg-emerald-500'
              }`} />
              <span className="text-xs font-bold tracking-tight text-slate-700 dark:text-slate-300 uppercase">
                {user?.role === 'admin' ? (isId ? 'ADMIN KOTA' : 'CITY ADMIN') : user?.role === 'petugas' ? (isId ? 'PETUGAS SANITARIAN' : 'SANITARIAN') : (isId ? 'PEMILIK DEPOT' : 'DEPOT OPERATOR')}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
            {user?.role === 'admin' && (
              <>
                <NavItem icon="dashboard" label={isId ? 'Dasbor Utama' : 'Main Dashboard'} active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
                <NavItem icon="database" label={isId ? 'Master Depot' : 'Master Depots'} active={currentView === 'depot-master'} onClick={() => setCurrentView('depot-master')} />
                <NavItem icon="map" label={isId ? 'Peta Geospasial' : 'GIS Mapping'} active={currentView === 'gis-map'} onClick={() => setCurrentView('gis-map')} />
                <NavItem icon="file-text" label={isId ? 'Pemantauan IKL' : 'Inspection Logs'} active={currentView === 'inspection-monitoring'} onClick={() => setCurrentView('inspection-monitoring')} />
                <NavItem icon="help-circle" label={isId ? 'Kuesioner IKL' : 'IKL Questions'} active={currentView === 'questions-master'} onClick={() => setCurrentView('questions-master')} />
                <NavItem icon="file-check" label={isId ? 'Laporan & Ekspor' : 'Reports & Export'} active={currentView === 'reports'} onClick={() => setCurrentView('reports')} />
                <NavItem icon="shield" label={isId ? 'Jejak Audit' : 'Audit Trail'} active={currentView === 'audit-trail'} onClick={() => setCurrentView('audit-trail')} />
              </>
            )}
            {user?.role === 'petugas' && (
              <>
                <NavItem icon="dashboard" label={isId ? 'Dasbor Petugas' : 'Officer Dashboard'} active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
                <NavItem icon="file-check" label={isId ? 'Formulir IKL' : 'New Inspection'} active={currentView === 'ikl-form'} onClick={() => setCurrentView('ikl-form')} />
                <NavItem icon="database" label={isId ? 'Daftar Depot' : 'Depot List'} active={currentView === 'depot-master'} onClick={() => setCurrentView('depot-master')} />
                <NavItem icon="file-text" label={isId ? 'Riwayat Inspeksi' : 'My History'} active={currentView === 'inspection-monitoring'} onClick={() => setCurrentView('inspection-monitoring')} />
              </>
            )}
            {user?.role === 'pemilik' && (
              <>
                <NavItem icon="dashboard" label={isId ? 'Dasbor Pemilik' : 'Owner Overview'} active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
                <NavItem icon="file-text" label={isId ? 'Hasil & Rekomendasi' : 'Inspections & Tips'} active={currentView === 'inspection-monitoring'} onClick={() => setCurrentView('inspection-monitoring')} />
                <NavItem icon="award" label={isId ? 'Sertifikat IKL' : 'IKL Certificates'} active={currentView === 'reports'} onClick={() => setCurrentView('reports')} />
              </>
            )}
          </nav>

          {/* Footer */}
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
                <h4 className="text-xs font-bold">{isId ? 'Sistem Normal' : 'System Normal'}</h4>
                <button onClick={logout} className="text-white/70 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10" title={isId ? 'Keluar' : 'Logout'}>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-40 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors flex items-center px-4 sm:px-6">
          <div className="flex-1 flex items-center justify-between">
            <div className="flex-1 max-w-md hidden sm:block relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder={isId ? 'Pencarian cepat depot, pemilik, petugas...' : 'Quick search depots, owners, sanitarian...'}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0A4DA2] focus:border-transparent transition-all"
              />
            </div>

            <div className="flex items-center space-x-3 ml-auto">
              {/* Language Switcher */}
              <button
                onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors relative"
                title={isId ? 'Ubah ke Bahasa Inggris' : 'Switch to Indonesian'}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="absolute bottom-1 right-1 text-[8px] font-bold font-mono tracking-tighter bg-blue-600 text-white rounded px-0.5 scale-90">
                  {language.toUpperCase()}
                </span>
              </button>

              {/* Theme Switcher */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {theme === 'dark' ? (
                  <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              {/* User Menu */}
              <div className="flex items-center space-x-2 pl-3 border-l border-slate-200 dark:border-slate-800">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 object-cover"
                />
                <div className="hidden md:block">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">{user?.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono leading-none capitalize">{user?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: string; label: string; active: boolean; onClick: () => void }) {
  const IconComponent = () => {
    switch (icon) {
      case 'dashboard': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>;
      case 'database': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>;
      case 'map': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>;
      case 'file-text': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
      case 'help-circle': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
      case 'file-check': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
      case 'shield': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
      case 'award': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>;
      default: return null;
    }
  };

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
        active
          ? 'bg-blue-50 text-[#0A4DA2] dark:bg-blue-950/40 dark:text-blue-300 shadow-sm border border-blue-100/30 dark:border-blue-900/40'
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <IconComponent />
      <span className="truncate">{label}</span>
    </button>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}