import client from './api';

export interface SendOtpResponse {
  message: string;
}

export interface VerifyOtpResponse {
  token: string;
  isNewBusiness: boolean;
}

export const authService = {
  sendOtp: async (phone: string): Promise<SendOtpResponse> => {
    const { data } = await client.post('/auth/send-otp', { phone });
    return data.data;
  },

  verifyOtp: async (phone: string, otp: string): Promise<VerifyOtpResponse> => {
    const { data } = await client.post('/auth/verify-otp', { phone, otp });
    return data.data;
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('businessId');
    }
  },
};
