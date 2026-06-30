import { User, Depot, IKLQuestion, Inspection, AuditLog } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 'user_admin',
    name: 'Dr. Hendra Saputra, M.Si.',
    email: 'admin@sidamiu.go.id',
    role: 'admin',
    phone: '+62 811-2345-6789',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    status: 'active'
  },
  {
    id: 'user_petugas_1',
    name: 'Budi Santoso, S.KM',
    email: 'budi@sidamiu.go.id',
    role: 'petugas',
    phone: '+62 812-3456-7890',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    district: 'Kecamatan Tambaksari',
    status: 'active'
  },
  {
    id: 'user_petugas_2',
    name: 'Rina Wijaya, A.Md.KL',
    email: 'rina@sidamiu.go.id',
    role: 'petugas',
    phone: '+62 813-4567-8901',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    district: 'Kecamatan Gubeng',
    status: 'active'
  },
  {
    id: 'user_pemilik_1',
    name: 'Joko Susilo',
    email: 'joko@depotsari.com',
    role: 'pemilik',
    phone: '+62 814-5678-9012',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    status: 'active'
  },
  {
    id: 'user_pemilik_2',
    name: 'Siti Aminah',
    email: 'siti@depottirta.com',
    role: 'pemilik',
    phone: '+62 815-6789-0123',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    status: 'active'
  }
];

export const MOCK_QUESTIONS: IKLQuestion[] = [
  // Section A: Location
  { id: 'A1', section: 'A', question: 'Lokasi depot berjarak cukup jauh dari sumber pencemaran (WC, tumpukan sampah, genangan air minimal 20m)?', weight: 5 },
  { id: 'A2', section: 'A', question: 'Lokasi depot tidak rawan banjir dan terlindungi dari debu jalanan?', weight: 4 },
  
  // Section B: Building
  { id: 'B1', section: 'B', question: 'Konstruksi bangunan kokoh, aman, bersih, dan mudah dibersihkan?', weight: 4 },
  { id: 'B2', section: 'B', question: 'Lantai rata, kedap air, tidak licin, dan tidak ada genangan air?', weight: 3 },
  { id: 'B3', section: 'B', question: 'Dinding dan langit-langit bersih, berwarna terang, bebas sarang laba-laba/debu?', weight: 3 },
  { id: 'B4', section: 'B', question: 'Ventilasi dan pencahayaan di dalam depot cukup memadai?', weight: 3 },
  
  // Section C: Equipment
  { id: 'C1', section: 'C', question: 'Peralatan utama (pipa pengisi, tangki penampung) terbuat dari bahan tara pangan (food grade) / stainless steel?', weight: 5 },
  { id: 'C2', section: 'C', question: 'Wadah pencucian galon dilengkapi sikat pembersih dan mesin pembersih bekerja sempurna?', weight: 4 },
  { id: 'C3', section: 'C', question: 'Mikrofilter (cartridge) dalam kondisi bersih, dipantau secara rutin, dan diganti berkala?', weight: 5 },
  { id: 'C4', section: 'C', question: 'Peralatan sterilisasi (lampu UV, generator ozon) berfungsi penuh dan menyala?', weight: 5 },

  // Section D: Raw Water
  { id: 'D1', section: 'D', question: 'Air baku berasal dari sumber air yang terdaftar secara resmi dan teruji laboratorium?', weight: 5 },
  { id: 'D2', section: 'D', question: 'Memiliki bukti dokumen pengiriman/pembelian air baku yang sah?', weight: 4 },
  { id: 'D3', section: 'D', question: 'Pengangkutan air baku menggunakan tangki khusus air minum yang bersih dan tertutup rapat?', weight: 5 },

  // Section E: Treatment
  { id: 'E1', section: 'E', question: 'Proses filtrasi, sterilisasi, dan pengisian galon dilakukan secara berurutan dan higienis?', weight: 5 },
  { id: 'E2', section: 'E', question: 'Sistem pengisian galon tertutup rapat dan terhindar dari kontak fisik langsung?', weight: 5 },

  // Section F: Sanitation
  { id: 'F1', section: 'F', question: 'Tersedia tempat sampah tertutup yang dilapisi kantong plastik di dalam depot?', weight: 3 },
  { id: 'F2', section: 'F', question: 'Tersedia fasilitas cuci tangan yang dilengkapi sabun dan air mengalir bagi operator?', weight: 4 },
  { id: 'F3', section: 'F', question: 'Kondisi sanitasi lingkungan luar depot terpelihara dengan bersih?', weight: 3 },

  // Section G: Hygiene
  { id: 'G1', section: 'G', question: 'Operator mengenakan pakaian kerja bersih dan menjaga kebersihan tangan (kuku dipotong pendek)?', weight: 4 },
  { id: 'G2', section: 'G', question: 'Operator tidak merokok, meludah, makan, atau minum saat melayani dan mengisi galon?', weight: 4 },
  { id: 'G3', section: 'G', question: 'Operator telah mengikuti pelatihan hygiene sanitasi depot air minum dan memiliki sertifikat?', weight: 5 },

  // Section H: Administration
  { id: 'H1', section: 'H', question: 'Memiliki izin usaha Depot Air Minum Isi Ulang (NIB/SITU) yang masih berlaku?', weight: 4 },
  { id: 'H2', section: 'H', question: 'Memiliki catatan pemeriksaan kualitas air secara berkala (minimal 3 bulan sekali dari laboratorium terakreditasi)?', weight: 5 }
];

export const MOCK_DEPOTS: Depot[] = [
  {
    id: 'depot_01',
    name: 'Depot Tirta Sari',
    ownerName: 'Joko Susilo',
    address: 'Jl. Dharmahusada Indah No. 45',
    province: 'Jawa Timur',
    city: 'Surabaya',
    district: 'Kecamatan Gubeng',
    village: 'Mojo',
    latitude: -7.2692,
    longitude: 112.7681,
    phoneNumber: '+62 812-7788-9900',
    waterSource: 'Mata Air Prigen (Tangki)',
    businessLicense: 'NIB-91200234567',
    photo: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400',
    qrCode: 'DEPOT-TIRTA-SARI-01',
    status: 'sehat',
    lastInspectionDate: '2026-06-15',
    lastScore: 92,
    certificateNo: 'IKL/3578/012/2026',
    certificateExpiry: '2027-06-15'
  },
  {
    id: 'depot_02',
    name: 'Depot Aqualife',
    ownerName: 'Siti Aminah',
    address: 'Jl. Karang Menur Timur No. 12',
    province: 'Jawa Timur',
    city: 'Surabaya',
    district: 'Kecamatan Gubeng',
    village: 'Airlangga',
    latitude: -7.2754,
    longitude: 112.7601,
    phoneNumber: '+62 813-8899-0011',
    waterSource: 'PDAM Surabaya (Filter Ganda)',
    businessLicense: 'NIB-81200987654',
    photo: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400',
    qrCode: 'DEPOT-AQUALIFE-02',
    status: 'sehat',
    lastInspectionDate: '2026-06-18',
    lastScore: 88,
    certificateNo: 'IKL/3578/015/2026',
    certificateExpiry: '2027-06-18'
  },
  {
    id: 'depot_03',
    name: 'Depot Banyu Adem',
    ownerName: 'Hendra Wijaya',
    address: 'Jl. Bronggalan II No. 8',
    province: 'Jawa Timur',
    city: 'Surabaya',
    district: 'Kecamatan Tambaksari',
    village: 'Ploso',
    latitude: -7.2523,
    longitude: 112.7665,
    phoneNumber: '+62 856-1122-3344',
    waterSource: 'Mata Air Pandaan',
    businessLicense: 'NIB-71200345678',
    photo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    qrCode: 'DEPOT-BANYU-ADEM-03',
    status: 'perlu_pembinaan',
    lastInspectionDate: '2026-05-10',
    lastScore: 71,
    certificateNo: 'IKL/3578/009/2026',
    certificateExpiry: '2026-11-10'
  },
  {
    id: 'depot_04',
    name: 'Depot Sumber Segar',
    ownerName: 'Agus Subagyo',
    address: 'Jl. Pacar Kembang No. 102',
    province: 'Jawa Timur',
    city: 'Surabaya',
    district: 'Kecamatan Tambaksari',
    village: 'Pacar Kembang',
    latitude: -7.2588,
    longitude: 112.7725,
    phoneNumber: '+62 878-5566-7788',
    waterSource: 'Mata Air Prigen (Tangki)',
    businessLicense: 'NIB-61200456789',
    photo: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?w=400',
    qrCode: 'DEPOT-SUMBER-SEGAR-04',
    status: 'tidak_sehat',
    lastInspectionDate: '2026-06-20',
    lastScore: 54,
    certificateNo: undefined,
    certificateExpiry: undefined
  },
  {
    id: 'depot_05',
    name: 'Depot Oasis Mineral',
    ownerName: 'Dewi Lestari',
    address: 'Jl. Kedungdoro No. 89',
    province: 'Jawa Timur',
    city: 'Surabaya',
    district: 'Kecamatan Tegalsari',
    village: 'Kedungdoro',
    latitude: -7.2625,
    longitude: 112.7352,
    phoneNumber: '+62 811-9988-7766',
    waterSource: 'Mata Air Trawas (Tangki)',
    businessLicense: 'NIB-51200567890',
    photo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400',
    qrCode: 'DEPOT-OASIS-MINERAL-05',
    status: 'sehat',
    lastInspectionDate: '2026-06-05',
    lastScore: 95,
    certificateNo: 'IKL/3578/005/2026',
    certificateExpiry: '2027-06-05'
  },
  {
    id: 'depot_06',
    name: 'Depot Tirta Kencana',
    ownerName: 'Bambang Riyadi',
    address: 'Jl. Dinoyo No. 135',
    province: 'Jawa Timur',
    city: 'Surabaya',
    district: 'Kecamatan Tegalsari',
    village: 'Keputran',
    latitude: -7.2801,
    longitude: 112.7412,
    phoneNumber: '+62 812-4455-6677',
    waterSource: 'Mata Air Prigen (Tangki)',
    businessLicense: 'NIB-41200678901',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400',
    qrCode: 'DEPOT-TIRTA-KENCANA-06',
    status: 'perlu_pembinaan',
    lastInspectionDate: '2026-04-22',
    lastScore: 68,
    certificateNo: 'IKL/3578/001/2026',
    certificateExpiry: '2026-10-22'
  }
];

export const MOCK_INSPECTIONS: Inspection[] = [
  {
    id: 'insp_01',
    depotId: 'depot_01',
    depotName: 'Depot Tirta Sari',
    officerId: 'user_petugas_2',
    officerName: 'Rina Wijaya, A.Md.KL',
    date: '2026-06-15',
    score: 87,
    percentage: 92.5,
    status: 'sehat',
    answers: {
      'A1': { answer: 'yes', notes: 'Sangat jauh dari selokan dan tempat sampah.' },
      'A2': { answer: 'yes' },
      'B1': { answer: 'yes' },
      'B2': { answer: 'yes' },
      'B3': { answer: 'yes' },
      'B4': { answer: 'yes' },
      'C1': { answer: 'yes' },
      'C2': { answer: 'yes' },
      'C3': { answer: 'yes', notes: 'Log penggantian ada.' },
      'C4': { answer: 'yes' },
      'D1': { answer: 'yes' },
      'D2': { answer: 'yes' },
      'D3': { answer: 'yes' },
      'E1': { answer: 'yes' },
      'E2': { answer: 'yes' },
      'F1': { answer: 'no', notes: 'Tempat sampah tidak dilapisi kantong plastik' },
      'F2': { answer: 'yes' },
      'F3': { answer: 'yes' },
      'G1': { answer: 'yes' },
      'G2': { answer: 'yes' },
      'G3': { answer: 'no', notes: 'Sertifikat pelatihan dalam proses' },
      'H1': { answer: 'yes' },
      'H2': { answer: 'yes' }
    },
    recommendations: [
      'Segera lapisi tempat sampah dengan kantong plastik hitam.',
      'Selesaikan sertifikasi hygiene sanitasi untuk operator baru.'
    ],
    gps: { lat: -7.2692, lng: 112.7681 },
    timestamp: '2026-06-15 10:30:12',
    officerSignature: 'Signature_Rina_Wijaya',
    ownerSignature: 'Signature_Joko_Susilo'
  },
  {
    id: 'insp_02',
    depotId: 'depot_03',
    depotName: 'Depot Banyu Adem',
    officerId: 'user_petugas_1',
    officerName: 'Budi Santoso, S.KM',
    date: '2026-05-10',
    score: 67,
    percentage: 71.2,
    status: 'perlu_pembinaan',
    answers: {
      'A1': { answer: 'yes' },
      'A2': { answer: 'yes' },
      'B1': { answer: 'yes' },
      'B2': { answer: 'yes' },
      'B3': { answer: 'no', notes: 'Ada debu di langit-langit dekat pengisian' },
      'B4': { answer: 'yes' },
      'C1': { answer: 'yes' },
      'C2': { answer: 'no', notes: 'Sikat pembersih galon sudah usang' },
      'C3': { answer: 'no', notes: 'Penggantian filter telat 1 bulan' },
      'C4': { answer: 'yes' },
      'D1': { answer: 'yes' },
      'D2': { answer: 'yes' },
      'D3': { answer: 'yes' },
      'E1': { answer: 'yes' },
      'E2': { answer: 'no', notes: 'Pintu bilik pengisian kadang longgar' },
      'F1': { answer: 'yes' },
      'F2': { answer: 'no', notes: 'Kran cuci tangan mampet' },
      'F3': { answer: 'yes' },
      'G1': { answer: 'yes' },
      'G2': { answer: 'yes' },
      'G3': { answer: 'no', notes: 'Belum pernah ikut pelatihan' },
      'H1': { answer: 'yes' },
      'H2': { answer: 'no', notes: 'Belum uji lab kualitas air 6 bulan terakhir' }
    },
    recommendations: [
      'Ganti mikrofilter cartridge segera dan pasang catatan tanggal penggantian.',
      'Perbaiki kran fasilitas cuci tangan operator agar berfungsi kembali.',
      'Lakukan pengujian kualitas air minum ke laboratorium Dinas Kesehatan Kota Surabaya.',
      'Ganti sikat pembersih galon yang usang dengan yang baru.'
    ],
    gps: { lat: -7.2523, lng: 112.7665 },
    timestamp: '2026-05-10 14:15:00',
    officerSignature: 'Signature_Budi_Santoso',
    ownerSignature: 'Signature_Hendra_Wijaya'
  },
  {
    id: 'insp_03',
    depotId: 'depot_04',
    depotName: 'Depot Sumber Segar',
    officerId: 'user_petugas_1',
    officerName: 'Budi Santoso, S.KM',
    date: '2026-06-20',
    score: 51,
    percentage: 54.2,
    status: 'tidak_sehat',
    answers: {
      'A1': { answer: 'no', notes: 'Dekat dengan bak pembuangan sampah pasar' },
      'A2': { answer: 'no', notes: 'Sering berdebu tinggi dari jalan raya' },
      'B1': { answer: 'yes' },
      'B2': { answer: 'no', notes: 'Lantai licin dan ada lumut di sudut' },
      'B3': { answer: 'no', notes: 'Dinding kotor dan banyak sarang laba-laba' },
      'B4': { answer: 'yes' },
      'C1': { answer: 'yes' },
      'C2': { answer: 'no', notes: 'Tidak ada sikat otomatis' },
      'C3': { answer: 'no', notes: 'Mikrofilter hitam belum diganti' },
      'C4': { answer: 'no', notes: 'Lampu UV mati (tidak menyala biru)' },
      'D1': { answer: 'no', notes: 'Tidak punya izin dari penyedia air baku' },
      'D2': { answer: 'no', notes: 'Tidak ada dokumen jalan' },
      'D3': { answer: 'yes' },
      'E1': { answer: 'yes' },
      'E2': { answer: 'no', notes: 'Bilik pengisian terbuka tanpa kaca penutup' },
      'F1': { answer: 'no' },
      'F2': { answer: 'no', notes: 'Sabun habis' },
      'F3': { answer: 'no', notes: 'Ada selokan mampet di depan depot' },
      'G1': { answer: 'yes' },
      'G2': { answer: 'no', notes: 'Operator terlihat merokok saat pengisian' },
      'G3': { answer: 'no' },
      'H1': { answer: 'no', notes: 'NIB tidak aktif/habis masa berlaku' },
      'H2': { answer: 'no', notes: 'Sama sekali tidak pernah uji lab air' }
    },
    recommendations: [
      'HENTIKAN OPERASI SEMENTARA sampai lampu sterilisasi UV diganti dan menyala.',
      'Ganti seluruh mikrofilter yang sudah menghitam segera.',
      'Bersihkan lumut di lantai dan debu di langit-langit sebelum beroperasi.',
      'Tutup celah bilik pengisian dengan kaca atau pintu akrilik berengsel otomatis.',
      'Tegur keras operator agar TIDAK BOLEH merokok di area pengisian.',
      'Segera urus perpanjangan izin NIB dan lakukan uji lab kualitas air minum.'
    ],
    gps: { lat: -7.2588, lng: 112.7725 },
    timestamp: '2026-06-20 09:45:10',
    officerSignature: 'Signature_Budi_Santoso',
    ownerSignature: 'Signature_Agus_Subagyo'
  }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log_01',
    userId: 'user_admin',
    userName: 'Dr. Hendra Saputra, M.Si.',
    role: 'admin',
    action: 'LOGIN',
    details: 'Berhasil login ke sistem melalui komputer dinas',
    timestamp: '2026-06-28 08:30:12',
    ip: '10.252.12.45'
  },
  {
    id: 'log_02',
    userId: 'user_petugas_2',
    userName: 'Rina Wijaya, A.Md.KL',
    role: 'petugas',
    action: 'INSPECT',
    details: 'Melakukan Inspeksi Kesehatan Lingkungan di Depot Tirta Sari (Skor 92.5%)',
    timestamp: '2026-06-15 10:45:00',
    ip: '10.252.18.22'
  },
  {
    id: 'log_03',
    userId: 'user_admin',
    userName: 'Dr. Hendra Saputra, M.Si.',
    role: 'admin',
    action: 'CREATE',
    details: 'Menambahkan Depot Oasis Mineral baru ke database',
    timestamp: '2026-06-05 11:20:15',
    ip: '10.252.12.45'
  },
  {
    id: 'log_04',
    userId: 'user_admin',
    userName: 'Dr. Hendra Saputra, M.Si.',
    role: 'admin',
    action: 'EXPORT',
    details: 'Mengekspor laporan rekapitulasi IKL Kota Surabaya bulan Mei ke Excel',
    timestamp: '2026-06-01 15:40:22',
    ip: '10.252.12.45'
  },
  {
    id: 'log_05',
    userId: 'user_petugas_1',
    userName: 'Budi Santoso, S.KM',
    role: 'petugas',
    action: 'UPDATE',
    details: 'Memperbaharui jadwal inspeksi Depot Banyu Adem',
    timestamp: '2026-05-09 13:10:05',
    ip: '10.252.20.101'
  }
];

export const TRANSLATIONS = {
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
    heroBtnDash: 'Buka Dasbor'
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
    heroBtnDash: 'Go to Dashboard'
  }
};
