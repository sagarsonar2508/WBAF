import React from 'react';
import Head from 'next/head';
import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title = 'Auth' }) => {
  return (
    <>
      <Head>
        <title>{title} | WhatsApp Bot</title>
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">🤖 WhatsApp Bot</h1>
            <p className="text-gray-600 mt-2">Automate your business on WhatsApp</p>
          </div>
          {children}
        </div>
      </div>
    </>
  );
};
