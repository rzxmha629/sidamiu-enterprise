import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import { Shield, Mail, Lock, X } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const { isId } = useLanguage();
  const { isDark } = useTheme();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login({ email, password });
    } catch (err) {
      setError(isId ? 'Email atau kata sandi salah!' : 'Invalid email or password!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (role: 'admin' | 'petugas' | 'pemilik') => {
    setError('');
    setIsLoading(true);

    try {
      const demoCredentials = {
        admin: { email: 'admin@sidamiu.go.id', password: 'admin123' },
        petugas: { email: 'budi@sidamiu.go.id', password: 'petugas123' },
        pemilik: { email: 'joko@depotsari.com', password: 'pemilik123' },
      };
      
      await login(demoCredentials[role]);
    } catch (err) {
      setError(isId ? 'Login demo gagal!' : 'Demo login failed!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${isDark ? 'bg-slate-950' : 'bg-[#F8FAFC]'}`}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0A4DA2] to-[#00C6FF] shadow-lg shadow-blue-500/20 mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">SIDAMIU</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {isId ? 'Sistem Informasi Depot Air Minum Isi Ulang' : 'Refill Drinking Water Depot Information System'}
          </p>
        </div>

        {/* Login Card */}
        <div className={`rounded-3xl p-8 shadow-2xl ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'}`}>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            {isId ? 'Masuk ke Portal' : 'Secure Login'}
          </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-xl text-sm text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                {isId ? 'Alamat Email' : 'Email Address'}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="admin@sidamiu.go.id"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                {isId ? 'Kata Sandi' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#0A4DA2] hover:bg-[#1976D2] disabled:opacity-50 text-white py-2.5 rounded-xl text-sm font-semibold transition-all"
            >
              {isLoading ? (isId ? 'Masuk...' : 'Signing in...') : (isId ? 'Masuk' : 'Sign In')}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs text-center text-slate-500 dark:text-slate-400 mb-3">
              {isId ? 'Atau masuk dengan akun demo:' : 'Or sign in with demo account:'}
            </p>
            <div className="space-y-2">
              <button
                onClick={() => handleDemoLogin('admin')}
                className="w-full py-2 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all"
              >
                {isId ? 'Administrator Dinas' : 'District Administrator'}
              </button>
              <button
                onClick={() => handleDemoLogin('petugas')}
                className="w-full py-2 rounded-xl border border-cyan-200 dark:border-cyan-900 bg-cyan-50 dark:bg-cyan-950/20 text-cyan-700 dark:text-cyan-300 text-xs font-semibold hover:bg-cyan-100 dark:hover:bg-cyan-900/30 transition-all"
              >
                {isId ? 'Petugas Sanitarian' : 'Sanitarian Officer'}
              </button>
              <button
                onClick={() => handleDemoLogin('pemilik')}
                className="w-full py-2 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-all"
              >
                {isId ? 'Pemilik Depot' : 'Depot Owner'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}