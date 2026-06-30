import { httpClient } from '../api/http-client';
import { API_ENDPOINTS } from '../config/api.config';
import type { AuditLog } from '../types';

export const auditService = {
  async getAll(): Promise<AuditLog[]> {
    return httpClient.get(API_ENDPOINTS.AUDIT.LOGS);
  },

  async getByUser(userId: string): Promise<AuditLog[]> {
    return httpClient.get(`${API_ENDPOINTS.AUDIT.LOGS}?userId=${userId}`);
  },

  async getByAction(action: string): Promise<AuditLog[]> {
    return httpClient.get(`${API_ENDPOINTS.AUDIT.LOGS}?action=${action}`);
  },
};