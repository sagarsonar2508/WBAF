import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { businessService, Business } from '../services/business';
import { MessageSquare, Users, Calendar, TrendingUp } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';

export default function Dashboard() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBusiness();
  }, []);

  const fetchBusiness = async () => {
    try {
      const data = await businessService.getBusiness();
      setBusiness(data);
    } catch (error: any) {
      toast.error('Failed to load business info');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <DashboardLayout><div>Loading...</div></DashboardLayout>;
  }

  const stats = [
    {
      label: 'Active Status',
      value: business?.isActive ? '🟢 Active' : '🔴 Inactive',
      icon: MessageSquare,
    },
    {
      label: 'Messages Sent',
      value: '1,234',
      icon: TrendingUp,
    },
    {
      label: 'Leads Captured',
      value: business?.subscription ? '45' : '0',
      icon: Users,
    },
    {
      label: 'Bookings',
      value: business?.subscription ? '12' : '0',
      icon: Calendar,
    },
  ];

  return (
    <DashboardLayout title="Dashboard">
      <ToastContainer position="bottom-right" />
      
      <div className="space-y-8">
        {/* Welcome */}
        <div className="card border-l-4 border-blue-600 bg-blue-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome, {business?.name}! 👋
          </h2>
          <p className="text-gray-600">
            Your WhatsApp bot is {business?.isActive ? 'live and running' : 'paused'}. 
            {!business?.subscription && ' Upgrade to activate your bot.'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <Icon className="text-blue-600" size={24} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Quick Setup</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <input type="checkbox" checked={!!business?.name} disabled className="w-5 h-5" />
                <span className="text-gray-700">Business Profile</span>
              </li>
              <li className="flex items-center gap-3">
                <input type="checkbox" checked={!!business?.templates?.length} disabled className="w-5 h-5" />
                <span className="text-gray-700">Message Templates</span>
              </li>
              <li className="flex items-center gap-3">
                <input type="checkbox" checked={!!business?.subscription} disabled className="w-5 h-5" />
                <span className="text-gray-700">Payment Subscription</span>
              </li>
            </ul>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold mb-4">Subscription Status</h3>
            {business?.subscription ? (
              <div>
                <p className="text-2xl font-bold text-green-600 mb-2">
                  {business.subscription.plan} Plan
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Status: <span className="font-medium">{business.subscription.status}</span>
                </p>
                <button className="btn-secondary text-sm">Manage Subscription</button>
              </div>
            ) : (
              <div>
                <p className="text-gray-600 mb-4">No active subscription</p>
                <button className="btn-primary text-sm">Upgrade Now</button>
              </div>
            )}
          </div>
        </div>

        {/* How It Works */}
        <div className="card bg-gradient-to-r from-blue-50 to-indigo-50">
          <h3 className="text-lg font-bold mb-4">How Your Bot Works</h3>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <p className="font-medium text-gray-900">Customer texts your WhatsApp number</p>
                <p className="text-sm text-gray-600">They ask a question like "What's your price?"</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <p className="font-medium text-gray-900">Your bot matches the message</p>
                <p className="text-sm text-gray-600">It looks for keywords in your templates</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
              <div>
                <p className="font-medium text-gray-900">Bot sends an instant reply</p>
                <p className="text-sm text-gray-600">The customer gets an immediate, personalized response</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
