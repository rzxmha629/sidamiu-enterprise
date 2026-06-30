export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  TIMEOUT: 10000,
  TOKEN_KEY: 'sidamiu_auth_token',
  USER_KEY: 'sidamiu_user',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  DEPOTS: {
    LIST: '/depots',
    CREATE: '/depots',
    UPDATE: '/depots',
    DELETE: '/depots',
    GET_BY_ID: '/depots',
  },
  INSPECTIONS: {
    LIST: '/inspections',
    CREATE: '/inspections',
    GET_BY_ID: '/inspections',
  },
  QUESTIONS: {
    LIST: '/questions',
  },
  REPORTS: {
    DASHBOARD: '/reports/dashboard',
    LIST: '/reports',
    EXPORT: '/reports/export',
  },
  AUDIT: {
    LOGS: '/audit/logs',
  },
} as const;

export const ROLES = {
  ADMIN: 'admin',
  PETUGAS: 'petugas',
  PEMILIK: 'pemilik',
} as const;

export const DEPOT_STATUS = {
  SEHAT: 'sehat',
  PERLU_PEMBINAAN: 'perlu_pembinaan',
  TIDAK_SEHAT: 'tidak_sehat',
} as const;

export const STATUS_LABELS = {
  id: {
    [DEPOT_STATUS.SEHAT]: 'Sehat (Laik)',
    [DEPOT_STATUS.PERLU_PEMBINAAN]: 'Perlu Pembinaan',
    [DEPOT_STATUS.TIDAK_SEHAT]: 'Tidak Layak',
  },
  en: {
    [DEPOT_STATUS.SEHAT]: 'Healthy (Passed)',
    [DEPOT_STATUS.PERLU_PEMBINAAN]: 'Needs Guidance',
    [DEPOT_STATUS.TIDAK_SEHAT]: 'Unhealthy (Failed)',
  },
};

export const STATUS_COLORS = {
  [DEPOT_STATUS.SEHAT]: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-900',
    dot: 'bg-emerald-500',
  },
  [DEPOT_STATUS.PERLU_PEMBINAAN]: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-900',
    dot: 'bg-amber-500',
  },
  [DEPOT_STATUS.TIDAK_SEHAT]: {
    bg: 'bg-red-50 dark:bg-red-950/20',
    text: 'text-red-700 dark:text-red-400',
    border: 'border-red-200 dark:border-red-900',
    dot: 'bg-red-500',
  },
};

export const DISTRICTS = [
  'Kecamatan Gubeng',
  'Kecamatan Tambaksari',
  'Kecamatan Tegalsari',
  'Kecamatan Rungkut',
  'Kecamatan Wonokromo',
] as const;

export const WATER_SOURCES = [
  'Mata Air Prigen (Tangki)',
  'PDAM Surabaya (Filter Ganda)',
  'Mata Air Pandaan',
  'Mata Air Trawas (Tangki)',
] as const;