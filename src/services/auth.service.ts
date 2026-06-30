import { httpClient } from '../api/http-client';
import { API_ENDPOINTS } from '../config/api.config';
import type { User, LoginCredentials } from '../types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    const response = await httpClient.post<{ user: User; token: string }>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    return response;
  },

  async logout(): Promise<void> {
    await httpClient.post(API_ENDPOINTS.AUTH.LOGOUT, {});
  },

  async refreshToken(): Promise<{ token: string }> {
    const response = await httpClient.post<{ token: string }>(
      API_ENDPOINTS.AUTH.REFRESH,
      {}
    );
    return response;
  },
};