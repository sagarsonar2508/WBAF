import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { AuthLayout } from '../components/AuthLayout';
import { authService } from '../services/auth';
import { useAuthStore } from '../hooks/useAuth';
import { usePublicOnly } from '../hooks/usePublicOnly';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Login() {
  usePublicOnly();
  const router = useRouter();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const { setToken, setBusinessId } = useAuthStore();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      toast.error('Please enter your phone number');
      return;
    }

    setLoading(true);
    try {
      await authService.sendOtp(phone);
      setStep('otp');
      toast.success('OTP sent to your WhatsApp!');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      toast.error('Please enter the OTP');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.verifyOtp(phone, otp);
      setToken(response.token);
      
      // For new businesses, go to onboarding
      if (response.isNewBusiness) {
        router.push('/onboarding');
      } else {
        router.push('/dashboard');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Login">
      <ToastContainer position="bottom-right" />
      
      {step === 'phone' ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              WhatsApp Number
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input w-full"
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1">
              Include your country code (e.g., +91 for India)
            </p>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter OTP
            </label>
            <p className="text-sm text-gray-600 mb-4">
              Check your WhatsApp for a 6-digit code
            </p>
            <input
              type="text"
              placeholder="123456"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="input w-full text-center text-2xl tracking-widest"
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
          <button
            type="button"
            onClick={() => setStep('phone')}
            className="btn-secondary w-full"
            disabled={loading}
          >
            Back
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
