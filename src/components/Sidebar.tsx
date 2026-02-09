import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuthStore } from '../hooks/useAuth';
import { LogOut, Home, Database, DollarSign, MessageSquare, Settings } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const router = useRouter();
  const { logout } = useAuthStore();

  const menuItems = [
    { label: 'Dashboard', href: '/dashboard', icon: Home },
    { label: 'Bookings', href: '/dashboard/bookings', icon: Database },
    { label: 'Templates', href: '/dashboard/templates', icon: MessageSquare },
    { label: 'Billing', href: '/dashboard/billing', icon: DollarSign },
    { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="bg-white shadow h-screen sticky top-0">
      <div className="px-4 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-8">Bot Control</h2>

        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = router.pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-900'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          onClick={handleLogout}
          className="w-full mt-8 flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </nav>
  );
};
