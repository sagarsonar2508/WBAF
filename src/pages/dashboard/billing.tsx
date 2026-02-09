import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { businessService } from '../../services/business';
import { paymentService } from '../../services/payments';
import { ToastContainer, toast } from 'react-toastify';
import { CreditCard, Check } from 'lucide-react';

export default function Billing() {
  const [business, setBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBusiness();
  }, []);

  const fetchBusiness = async () => {
    try {
      const data = await businessService.getBusiness();
      setBusiness(data);
    } catch (error: any) {
      toast.error('Failed to load billing info');
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async (plan: 'BASIC' | 'PRO' | 'PREMIUM') => {
    try {
      const response = await paymentService.createSubscription({
        plan,
        phone: business.phone,
      });
      if (response.shortUrl) {
        window.location.href = response.shortUrl;
      }
    } catch (error: any) {
      toast.error('Failed to create subscription');
    }
  };

  if (loading) {
    return <DashboardLayout title="Billing"><div>Loading...</div></DashboardLayout>;
  }

  const plans = [
    {
      id: 'BASIC',
      name: 'Basic',
      price: '₹299',
      description: 'Perfect for getting started',
      features: ['Auto-reply', 'Lead tracking', 'Up to 100 messages/day'],
    },
    {
      id: 'PRO',
      name: 'Pro',
      price: '₹599',
      description: 'For growing businesses',
      features: ['Everything in Basic', 'Booking system', 'Priority support', 'Up to 500 messages/day'],
    },
    {
      id: 'PREMIUM',
      name: 'Premium',
      price: '₹999',
      description: 'For scaling operations',
      features: ['Everything in Pro', 'Analytics', 'Custom workflow', 'Unlimited messages'],
    },
  ];

  return (
    <DashboardLayout title="Billing">
      <ToastContainer position="bottom-right" />
      
      <div className="space-y-8">
        {/* Current Plan */}
        {business?.subscription && (
          <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-600">
            <h2 className="text-2xl font-bold mb-4">Current Plan</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Plan Name</p>
                <p className="text-2xl font-bold text-blue-600">{business.subscription.plan}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <p className="text-lg font-bold text-green-600">
                  ✓ {business.subscription.status}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Next Billing</p>
                <p className="text-lg font-bold">
                  {business.subscription.currentPeriodEnd
                    ? new Date(business.subscription.currentPeriodEnd).toLocaleDateString()
                    : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Plans */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Available Plans</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`card ${
                  business?.subscription?.plan === plan.id
                    ? 'border-2 border-green-600 bg-green-50'
                    : 'border border-gray-200'
                }`}
              >
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                <p className="text-3xl font-bold text-blue-600 mb-4">{plan.price}/month</p>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {business?.subscription?.plan === plan.id ? (
                  <button className="btn-secondary w-full" disabled>
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handleUpgrade(plan.id as any)}
                    className="btn-primary w-full"
                  >
                    {business?.subscription ? 'Upgrade' : 'Select Plan'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Billing Info */}
        <div className="card">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <CreditCard size={24} />
            Billing Information
          </h2>
          <p className="text-gray-600 mb-4">
            All payments are processed securely through Razorpay.
          </p>
          <button className="btn-secondary">View Invoice History</button>
        </div>
      </div>
    </DashboardLayout>
  );
}
