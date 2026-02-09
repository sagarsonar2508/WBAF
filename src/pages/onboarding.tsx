import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { DashboardLayout } from '../components/DashboardLayout';
import { businessService, Business } from '../services/business';
import { paymentService } from '../services/payments';
import { useAuthGuard } from '../hooks/useAuthGuard';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Onboarding() {
  useAuthGuard();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [business, setBusiness] = useState<Partial<Business>>({
    name: '',
    category: 'salon',
    workingHoursStart: '09:00',
    workingHoursEnd: '18:00',
  });
  const [selectedPlan, setSelectedPlan] = useState<'BASIC' | 'PRO' | 'PREMIUM'>('BASIC');

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    try {
      const data = await businessService.getBusiness();
      if (data.isOnboarded) {
        router.push('/dashboard');
      } else {
        setBusiness(data);
      }
    } catch (error) {
      console.error('Failed to fetch business:', error);
    }
  };

  const handleUpdateBusiness = async () => {
    if (!business.name) {
      toast.error('Please enter your business name');
      return;
    }

    setLoading(true);
    try {
      await businessService.updateBusiness(business);
      await businessService.setupTemplates();
      setStep(2);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to save business info');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = async () => {
    setLoading(true);
    try {
      const response = await paymentService.createSubscription({
        plan: selectedPlan,
        phone: business.phone!,
      });
      
      // Redirect to Razorpay checkout
      if (response.shortUrl) {
        window.location.href = response.shortUrl;
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create subscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <ToastContainer position="bottom-right" />
      
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-4">
            <span className={`text-sm font-medium ${step >= 1 ? 'text-blue-600' : 'text-gray-500'}`}>
              Business Info
            </span>
            <span className={`text-sm font-medium ${step >= 2 ? 'text-blue-600' : 'text-gray-500'}`}>
              Payment
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 2) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Business Info */}
        {step === 1 && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Tell us about your business</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name *
                </label>
                <input
                  type="text"
                  value={business.name || ''}
                  onChange={(e) => setBusiness({ ...business, name: e.target.value })}
                  placeholder="e.g., John's Salon"
                  className="input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={business.category || 'salon'}
                  onChange={(e) => setBusiness({ ...business, category: e.target.value })}
                  className="input w-full"
                >
                  <option value="salon">Salon</option>
                  <option value="clinic">Clinic</option>
                  <option value="tutor">Tutor</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Opens At
                  </label>
                  <input
                    type="time"
                    value={business.workingHoursStart || '09:00'}
                    onChange={(e) =>
                      setBusiness({ ...business, workingHoursStart: e.target.value })
                    }
                    className="input w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Closes At
                  </label>
                  <input
                    type="time"
                    value={business.workingHoursEnd || '18:00'}
                    onChange={(e) =>
                      setBusiness({ ...business, workingHoursEnd: e.target.value })
                    }
                    className="input w-full"
                  />
                </div>
              </div>

              <button
                onClick={handleUpdateBusiness}
                disabled={loading}
                className="btn-primary w-full mt-6"
              >
                {loading ? 'Saving...' : 'Next: Choose Plan'}
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Choose your plan</h2>
              <p className="text-gray-600 mb-6">
                Start free, upgrade anytime. Cancel instantly.
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { id: 'BASIC', name: 'Basic', price: '₹299', features: ['Auto-reply', 'Lead tracking', 'Up to 100 messages/day'] },
                  { id: 'PRO', name: 'Pro', price: '₹599', features: ['Everything in Basic', 'Booking system', 'Priority support', 'Up to 500 messages/day'] },
                  { id: 'PREMIUM', name: 'Premium', price: '₹999', features: ['Everything in Pro', 'Analytics', 'Custom workflow', 'Unlimited messages'] },
                ].map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id as any)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      selectedPlan === plan.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <h3 className="font-bold text-lg mb-2">{plan.name}</h3>
                    <p className="text-2xl font-bold text-blue-600 mb-4">{plan.price}</p>
                    <ul className="text-sm space-y-1 text-gray-600">
                      {plan.features.map((f) => (
                        <li key={f}>✓ {f}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <button
                onClick={handleSelectPlan}
                disabled={loading}
                className="btn-primary w-full mt-6"
              >
                {loading ? 'Processing...' : 'Continue to Payment'}
              </button>
            </div>

            <div className="text-center">
              <button
                onClick={() => setStep(1)}
                className="text-blue-600 hover:underline"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
