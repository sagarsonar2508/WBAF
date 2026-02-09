import client from './api';

export interface PaymentData {
  plan: 'BASIC' | 'PRO' | 'PREMIUM';
  phone: string;
}

export interface SubscriptionResponse {
  subscriptionId: string;
  shortUrl: string;
}

export const paymentService = {
  createSubscription: async (data: PaymentData): Promise<SubscriptionResponse> => {
    const response = await client.post('/payments/create-subscription', data);
    return response.data.data;
  },
};
