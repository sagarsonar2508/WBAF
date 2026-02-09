import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuthStore } from '../hooks/useAuth';
import { useEffect } from 'react';
import { MessageCircle, Zap, TrendingUp, BarChart3 } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, loadFromStorage } = useAuthStore();

  useEffect(() => {
    loadFromStorage();
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router, loadFromStorage]);

  return (
    <>
      <Head>
        <title>WhatsApp Business Bot - Automate Your Business</title>
        <meta name="description" content="Whatsapp business bot for small businesses" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Navigation */}
        <nav className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-blue-600">🤖 WhatsApp Bot</h1>
              <Link href="/login" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Turn WhatsApp Into Your Business Superpower
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Auto-reply to customers, take bookings, capture leads – all on WhatsApp.
            No code. No complexity. Just results.
          </p>
          <Link href="/login" className="btn-primary text-lg px-8 py-3">
            Start Free Today
          </Link>
        </section>

        {/* Features */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <MessageCircle size={40} className="mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Auto-Reply Bot</h3>
              <p className="text-gray-600">
                Answer common questions instantly. Your customers get instant responses 24/7.
              </p>
            </div>

            <div className="card text-center">
              <Zap size={40} className="mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Booking System</h3>
              <p className="text-gray-600">
                Let customers book appointments directly through WhatsApp.
              </p>
            </div>

            <div className="card text-center">
              <TrendingUp size={40} className="mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Lead Capture</h3>
              <p className="text-gray-600">
                Automatically track all leads and follow-ups in one place.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Plans</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Basic', price: '₹299', features: ['Auto-reply', 'Lead tracking'] },
                { name: 'Pro', price: '₹599', features: ['Everything in Basic', 'Booking system', 'Priority support'] },
                { name: 'Premium', price: '₹999', features: ['Everything in Pro', 'Analytics', 'Custom templates'] },
              ].map((plan) => (
                <div key={plan.name} className="card border-2 border-gray-200">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-3xl font-bold text-blue-600 mb-4">{plan.price}</p>
                  <p className="text-sm text-gray-600 mb-6">/month</p>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="text-gray-700">✓ {feature}</li>
                    ))}
                  </ul>
                  <Link href="/login" className="btn-primary w-full text-center">
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p>&copy; 2024 WhatsApp Bot. Designed to help small businesses grow.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
