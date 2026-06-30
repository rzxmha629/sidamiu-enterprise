import { httpClient } from '../api/http-client';
import { API_ENDPOINTS } from '../config/api.config';
import type { IKLQuestion } from '../types';

export const questionService = {
  async getAll(): Promise<IKLQuestion[]> {
    return httpClient.get(API_ENDPOINTS.QUESTIONS.LIST);
  },

  async getBySection(section: string): Promise<IKLQuestion[]> {
    return httpClient.get(`${API_ENDPOINTS.QUESTIONS.LIST}?section=${section}`);
  },
};