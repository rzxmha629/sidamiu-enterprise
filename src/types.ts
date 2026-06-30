export type Role = 'admin' | 'petugas' | 'pemilik';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone: string;
  avatar: string;
  district?: string; // For officers to handle specific areas
  village?: string;
  status?: 'active' | 'inactive';
}

export type DepotStatus = 'sehat' | 'perlu_pembinaan' | 'tidak_sehat';

export interface CreateDepotDto {
  name: string;
  ownerName: string;
  address: string;
  province: string;
  city: string;
  district: string;
  village: string;
  latitude: number;
  longitude: number;
  phoneNumber: string;
  waterSource: string;
  businessLicense: string;
  photo: string;
  status: DepotStatus;
}

export interface UpdateDepotDto extends Partial<CreateDepotDto> {
  id?: string;
}

export interface CreateInspectionDto {
  depotId: string;
  depotName: string;
  officerId: string;
  officerName: string;
  date: string;
  score: number;
  percentage: number;
  status: DepotStatus;
  answers: Record<string, IKLAnswer>;
  recommendations: string[];
  gps: {
    lat: number;
    lng: number;
  };
  officerSignature: string;
  ownerSignature: string;
  photos?: string[];
}

export interface Depot {
  id: string;
  name: string;
  ownerName: string;
  address: string;
  province: string;
  city: string;
  district: string;
  village: string;
  latitude: number;
  longitude: number;
  phoneNumber: string;
  waterSource: string;
  businessLicense: string;
  photo: string;
  qrCode: string;
  status: DepotStatus;
  lastInspectionDate?: string;
  lastScore?: number;
  certificateNo?: string;
  certificateExpiry?: string;
}

export type SectionType = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';

export interface IKLQuestion {
  id: string;
  section: SectionType;
  question: string;
  weight: number;
}

export interface IKLAnswer {
  answer: 'yes' | 'no' | 'na';
  notes?: string;
  image?: string;
}

export interface Inspection {
  id: string;
  depotId: string;
  depotName: string;
  officerId: string;
  officerName: string;
  date: string;
  score: number;
  percentage: number;
  status: DepotStatus;
  answers: Record<string, IKLAnswer>; // Key is question id
  recommendations: string[];
  gps: {
    lat: number;
    lng: number;
  };
  timestamp: string;
  officerSignature: string; // Base64 or drawing string
  ownerSignature: string; // Base64 or drawing string
  photos?: string[];
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  role: Role;
  action: 'LOGIN' | 'CREATE' | 'UPDATE' | 'DELETE' | 'EXPORT' | 'INSPECT';
  details: string;
  timestamp: string;
  ip: string;
}

export interface DashboardStats {
  totalDepots: number;
  totalInspections: number;
  healthyCount: number;
  needsGuidanceCount: number;
  unhealthyCount: number;
  averageScore: number;
  activeOfficers: number;
}

export interface ExportParams {
  district?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  format: 'xlsx' | 'pdf' | 'csv';
}

export interface LanguagePack {
  // Navigation & General
  brand: string;
  slogan: string;
  dashboard: string;
  about: string;
  features: string;
  stats: string;
  workflow: string;
  contact: string;
  login: string;
  logout: string;
  language: string;
  theme: string;
  profile: string;
  search: string;
  notifications: string;
  
  // Roles
  adminRole: string;
  officerRole: string;
  ownerRole: string;
  switchRole: string;
  
  // Statuses
  healthy: string;
  needImprovement: string;
  unhealthy: string;
  
  // Fields & Tables
  depotName: string;
  ownerName: string;
  address: string;
  score: string;
  status: string;
  action: string;
  date: string;
  officer: string;
  
  // Landing
  heroTitle: string;
  heroSub: string;
  heroBtnLearn: string;
  heroBtnLogin: string;
  heroBtnDash: string;
}
