import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Globe, 
  Sun, 
  Moon, 
  ChevronDown, 
  LogOut, 
  User, 
  ShieldAlert, 
  Settings,
  FlameKindling
} from 'lucide-react';
import { Role, User as UserType } from '../types';

interface HeaderProps {
  currentUser: UserType;
  availableRoles: { role: Role; name: string }[];
  onRoleSwitch: (role: Role) => void;
  onLogout: () => void;
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  globalSearch: string;
  setGlobalSearch: (search: string) => void;
}

export default function Header({
  currentUser,
  availableRoles,
  onRoleSwitch,
  onLogout,
  language,
  setLanguage,
  darkMode,
  setDarkMode,
  globalSearch,
  setGlobalSearch
}: HeaderProps) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const isId = language === 'id';

  // Realistic notification mock database
  const notifications = [
    { id: '1', text: isId ? 'Inspeksi baru selesai di Depot Tirta Sari oleh Rina Wijaya.' : 'New inspection completed at Depot Tirta Sari by Rina Wijaya.', time: '5m ago', unread: true },
    { id: '2', text: isId ? 'Skor Depot Sumber Segar berada di bawah batas minimum (54%). Peringatan dikirim.' : 'Depot Sumber Segar score is below minimum threshold (54%). Warning sent.', time: '2h ago', unread: true },
    { id: '3', text: isId ? 'Jadwal Inspeksi hari ini siap dilaksanakan.' : 'Today\'s inspection schedules are ready for execution.', time: '1d ago', unread: false }
  ];

  return (
    <header id="app-header" className="sticky top-0 z-40 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors flex items-center px-4 sm:px-6">
      <div className="flex-1 flex items-center justify-between">
        
        {/* Left Section: Search Bar */}
        <div className="flex-1 max-w-md hidden sm:block relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder={isId ? 'Pencarian cepat depot, pemilik, petugas...' : 'Quick search depots, owners, sanitarian...'}
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0A4DA2] focus:border-transparent transition-all"
          />
        </div>
        
        {/* Right Section: Buttons, Localization, Theme, Notifications & Profiles */}
        <div className="flex items-center space-x-3 ml-auto">
          
          {/* Quick Role Switcher (Crucial for Demo evaluation) */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-[#0A4DA2] dark:text-blue-300 px-3 py-1.5 rounded-lg text-xs font-bold tracking-tight flex items-center space-x-1 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-all"
            >
              <FlameKindling className="w-3.5 h-3.5 animate-pulse text-blue-600 dark:text-blue-400" />
              <span>{isId ? 'Simulasi Peran' : 'Demo Switch'}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden py-1">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                    {isId ? 'BERALIH KE PERAN:' : 'SWITCH DEV ROLE:'}
                  </span>
                </div>
                {availableRoles.map((roleOpt) => (
                  <button
                    key={roleOpt.role}
                    onClick={() => {
                      onRoleSwitch(roleOpt.role);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center justify-between transition-colors ${
                      currentUser.role === roleOpt.role
                        ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <span>{roleOpt.name}</span>
                    {currentUser.role === roleOpt.role && (
                      <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors relative"
            title={isId ? 'Ubah ke Bahasa Inggris' : 'Switch to Indonesian'}
          >
            <Globe className="w-4.5 h-4.5" />
            <span className="absolute bottom-1 right-1 text-[8px] font-bold font-mono tracking-tighter bg-blue-600 text-white rounded px-0.5 scale-90">
              {language.toUpperCase()}
            </span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-slate-600" />}
          </button>

          {/* Notification Button */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors relative"
            >
              <Bell className="w-4.5 h-4.5" />
              {notifications.some(n => n.unread) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
                  <span className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">
                    {isId ? 'Notifikasi Masuk' : 'Notifications'}
                  </span>
                  <span className="text-[10px] font-mono text-[#0A4DA2] dark:text-blue-400">
                    {isId ? 'Ada yang belum dibaca' : 'New messages'}
                  </span>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
                  {notifications.map((notif) => (
                    <div key={notif.id} className={`p-4 text-xs leading-relaxed ${notif.unread ? 'bg-blue-50/40 dark:bg-blue-950/10' : ''}`}>
                      <p className="text-slate-700 dark:text-slate-300 font-medium">{notif.text}</p>
                      <span className="text-[10px] text-slate-400 font-mono mt-1 block">{notif.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Separator */}
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 p-1 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 object-cover"
              />
              <div className="hidden md:block pr-1">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight truncate max-w-[120px]">{currentUser.name}</p>
                <p className="text-[10px] text-slate-400 font-mono leading-none capitalize mt-0.5">{currentUser.role}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden py-1">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono truncate">{currentUser.email}</p>
                </div>
                
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    // Just alert/state change or switch to profile if available
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center space-x-2"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  <span>{isId ? 'Profil Saya' : 'My Profile'}</span>
                </button>
                
                <button
                  onClick={() => setShowUserMenu(false)}
                  className="w-full text-left px-4 py-2 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center space-x-2"
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  <span>{isId ? 'Pengaturan' : 'Settings'}</span>
                </button>
                
                <hr className="border-slate-100 dark:border-slate-700 my-1" />
                
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout();
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center space-x-2"
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  <span>{isId ? 'Keluar' : 'Sign Out'}</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
