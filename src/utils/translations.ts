import React, { useMemo } from 'react';
import type { LanguagePack } from '../types';

export const TRANSLATIONS: Record<'id' | 'en', LanguagePack> = {
  id: {
    brand: 'SIDAMIU',
    slogan: 'Sistem Informasi Depot Air Minum Isi Ulang',
    dashboard: 'Dasbor',
    about: 'Tentang',
    features: 'Fitur Unggulan',
    stats: 'Statistik',
    workflow: 'Alur Kerja',
    contact: 'Hubungi Kami',
    login: 'Masuk Sistem',
    logout: 'Keluar',
    language: 'Bahasa',
    theme: 'Tema',
    profile: 'Profil Saya',
    search: 'Cari depot, pemilik, petugas...',
    notifications: 'Pemberitahuan',
    
    adminRole: 'Administrator Dinas',
    officerRole: 'Petugas Sanitarian',
    ownerRole: 'Pemilik Depot',
    switchRole: 'Beralih Peran',
    
    healthy: 'Sehat',
    needImprovement: 'Perlu Pembinaan',
    unhealthy: 'Tidak Sehat',
    
    depotName: 'Nama Depot',
    ownerName: 'Nama Pemilik',
    address: 'Alamat',
    score: 'Skor IKL',
    status: 'Status Kelayakan',
    action: 'Aksi',
    date: 'Tanggal Inspeksi',
    officer: 'Petugas Pemeriksa',
    
    heroTitle: 'Transformasi Digital Pengawasan Depot Air Minum',
    heroSub: 'Sistem monitoring Inspeksi Kesehatan Lingkungan (IKL) terintegrasi berbasis digital untuk menjamin kualitas air minum isi ulang yang higienis dan aman bagi masyarakat.',
    heroBtnLearn: 'Pelajari Lebih Lanjut',
    heroBtnLogin: 'Masuk Layanan',
    heroBtnDash: 'Buka Dasbor',
  },
  en: {
    brand: 'SIDAMIU',
    slogan: 'Refill Drinking Water Depot Information System',
    dashboard: 'Dashboard',
    about: 'About',
    features: 'Key Features',
    stats: 'Statistics',
    workflow: 'Workflow Timeline',
    contact: 'Contact Us',
    login: 'Login',
    logout: 'Sign Out',
    language: 'Language',
    theme: 'Theme',
    profile: 'My Profile',
    search: 'Search depot, owner, officer...',
    notifications: 'Notifications',
    
    adminRole: 'District Administrator',
    officerRole: 'Sanitarian Officer',
    ownerRole: 'Depot Owner',
    switchRole: 'Switch Role',
    
    healthy: 'Healthy',
    needImprovement: 'Needs Guidance',
    unhealthy: 'Unhealthy',
    
    depotName: 'Depot Name',
    ownerName: 'Owner Name',
    address: 'Address',
    score: 'IKL Score',
    status: 'Status',
    action: 'Action',
    date: 'Inspection Date',
    officer: 'Sanitarian Officer',
    
    heroTitle: 'Digital Transformation for Water Depot Inspections',
    heroSub: 'An integrated real-time Environmental Health Inspection (IKL) digital system to ensure the safety, hygiene, and outstanding quality of refill drinking water for local communities.',
    heroBtnLearn: 'Explore More',
    heroBtnLogin: 'Sign In',
    heroBtnDash: 'Go to Dashboard',
  },
};

export type Language = 'id' | 'en';

export function useTranslation() {
  const [language, setLanguage] = React.useState<Language>('id');

  const t = useMemo(() => {
    return (key: keyof LanguagePack): string => {
      return TRANSLATIONS[language][key] || key;
    };
  }, [language]);

  const isId = useMemo(() => language === 'id', [language]);

  return {
    t,
    language,
    setLanguage,
    isId,
  };
}