import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';

export default function AppLayout() {
  const { user, logout, hasRole } = useAuth();
  const { language, setLanguage, isId } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  if (!user) return null;

  const availableRoles = [
    { role: 'admin' as const, name: isId ? 'Administrator' : 'Administrator' },
    { role: 'petugas' as const, name: isId ? 'Petugas Sanitarian' : 'Sanitarian Officer' },
    { role: 'pemilik' as const, name: isId ? 'Pemilik Depot' : 'Depot Owner' },
  ];

  return (
    <div className={`min-h-screen flex ${theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-[#F8FAFC] text-slate-800'}`}>
      <Sidebar
        currentRole={user.role}
        activeView=""
        setActiveView={() => {}}
        language={language}
        onLogout={logout}
        mobileOpen={false}
        setMobileOpen={() => {}}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          currentUser={user}
          availableRoles={availableRoles}
          onRoleSwitch={(role) => {
            // Handle role switch
          }}
          onLogout={logout}
          language={language}
          setLanguage={setLanguage}
          darkMode={theme === 'dark'}
          setDarkMode={toggleTheme}
          globalSearch=""
          setGlobalSearch={() => {}}
        />

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {/* Content rendered by parent */}
        </main>
      </div>
    </div>
  );
}