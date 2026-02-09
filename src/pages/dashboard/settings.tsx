import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { businessService, Business } from '../../services/business';
import { useAuthStore } from '../../hooks/useAuth';
import { ToastContainer, toast } from 'react-toastify';
import { LogOut, Save } from 'lucide-react';
import { useRouter } from 'next/router';

export default function Settings() {
  const router = useRouter();
  const { logout } = useAuthStore();
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<Partial<Business>>({});

  useEffect(() => {
    fetchBusiness();
  }, []);

  const fetchBusiness = async () => {
    try {
      const data = await businessService.getBusiness();
      setBusiness(data);
      setFormData(data);
    } catch (error: any) {
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await businessService.updateBusiness(formData);
      toast.success('Settings saved successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (loading) {
    return <DashboardLayout title="Settings"><div>Loading...</div></DashboardLayout>;
  }

  return (
    <DashboardLayout title="Settings">
      <ToastContainer position="bottom-right" />
      
      <div className="max-w-2xl space-y-6">
        {/* Business Settings */}
        <div className="card">
          <h2 className="text-lg font-bold mb-4">Business Settings</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Business Name
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={formData.category || ''}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="input w-full"
              >
                <option value="salon">Salon</option>
                <option value="clinic">Clinic</option>
                <option value="tutor">Tutor</option>
                <option value="restaurant">Restaurant</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Opens At
                </label>
                <input
                  type="time"
                  value={formData.workingHoursStart || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, workingHoursStart: e.target.value })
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
                  value={formData.workingHoursEnd || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, workingHoursEnd: e.target.value })
                  }
                  className="input w-full"
                />
              </div>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary flex items-center gap-2"
            >
              <Save size={20} />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>

        {/* Account Settings */}
        <div className="card">
          <h2 className="text-lg font-bold mb-4">Account</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">WhatsApp Number</p>
              <p className="font-mono text-lg text-gray-900">{business?.phone}</p>
            </div>

            <button
              onClick={handleLogout}
              className="btn-secondary text-red-600 hover:bg-red-50 flex items-center gap-2 w-full justify-center"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="card border-2 border-red-200 bg-red-50">
          <h2 className="text-lg font-bold text-red-600 mb-4">Danger Zone</h2>
          <p className="text-gray-600 mb-4">
            Deleting your account will remove all data permanently.
          </p>
          <button className="btn-secondary text-red-600 border-red-200">
            Delete Account
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
