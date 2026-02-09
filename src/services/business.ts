import client from './api';

export interface Business {
  id: string;
  phone: string;
  name: string;
  category: string;
  workingHoursStart?: string;
  workingHoursEnd?: string;
  isActive: boolean;
  isOnboarded: boolean;
  subscription?: any;
  templates?: any[];
}

export const businessService = {
  getBusiness: async (): Promise<Business> => {
    const { data } = await client.get('/business');
    return data.data;
  },

  updateBusiness: async (updates: Partial<Business>): Promise<Business> => {
    const { data } = await client.put('/business', updates);
    return data.data;
  },

  setupTemplates: async (): Promise<void> => {
    await client.post('/business/setup-templates');
  },
};
