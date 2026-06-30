import { httpClient } from '../api/http-client';
import { API_CONFIG, API_ENDPOINTS } from '../config/api.config';
import type { DashboardStats, ExportParams } from '../types';

export const reportService = {
  async getDashboardStats(): Promise<DashboardStats> {
    return httpClient.get(API_ENDPOINTS.REPORTS.DASHBOARD);
  },

  async getAll(params?: { district?: string; status?: string; startDate?: string; endDate?: string }): Promise<unknown[]> {
    const queryParams = new URLSearchParams();
    if (params?.district) queryParams.append('district', params.district);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.startDate) queryParams.append('startDate', params.startDate);
    if (params?.endDate) queryParams.append('endDate', params.endDate);
    
    const query = queryParams.toString();
    return httpClient.get(`${API_ENDPOINTS.REPORTS.LIST}${query ? `?${query}` : ''}`);
  },

  async export(params: ExportParams): Promise<Blob> {
    const response = await fetch(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.REPORTS.EXPORT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem(API_CONFIG.TOKEN_KEY)}`,
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error('Export failed');
    }

    return response.blob();
  },
};