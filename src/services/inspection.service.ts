import { httpClient } from '../api/http-client';
import { API_ENDPOINTS } from '../config/api.config';
import type { Inspection, CreateInspectionDto } from '../types';

export const inspectionService = {
  async getAll(): Promise<Inspection[]> {
    return httpClient.get(API_ENDPOINTS.INSPECTIONS.LIST);
  },

  async getById(id: string): Promise<Inspection> {
    return httpClient.get(`${API_ENDPOINTS.INSPECTIONS.GET_BY_ID}/${id}`);
  },

  async create(data: CreateInspectionDto): Promise<Inspection> {
    return httpClient.post(API_ENDPOINTS.INSPECTIONS.CREATE, data);
  },

  async getByDepotId(depotId: string): Promise<Inspection[]> {
    return httpClient.get(`${API_ENDPOINTS.INSPECTIONS.LIST}?depotId=${depotId}`);
  },

  async getByOfficerId(officerId: string): Promise<Inspection[]> {
    return httpClient.get(`${API_ENDPOINTS.INSPECTIONS.LIST}?officerId=${officerId}`);
  },
};