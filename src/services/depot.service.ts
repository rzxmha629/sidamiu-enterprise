import { httpClient } from '../api/http-client';
import { API_ENDPOINTS } from '../config/api.config';
import type { Depot, CreateDepotDto, UpdateDepotDto } from '../types';

export const depotService = {
  async getAll(): Promise<Depot[]> {
    return httpClient.get(API_ENDPOINTS.DEPOTS.LIST);
  },

  async getById(id: string): Promise<Depot> {
    return httpClient.get(`${API_ENDPOINTS.DEPOTS.GET_BY_ID}/${id}`);
  },

  async create(data: CreateDepotDto): Promise<Depot> {
    return httpClient.post(API_ENDPOINTS.DEPOTS.CREATE, data);
  },

  async update(id: string, data: UpdateDepotDto): Promise<Depot> {
    return httpClient.put(`${API_ENDPOINTS.DEPOTS.UPDATE}/${id}`, data);
  },

  async delete(id: string): Promise<void> {
    await httpClient.delete(`${API_ENDPOINTS.DEPOTS.DELETE}/${id}`);
  },
};