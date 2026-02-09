import { ReactNode } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Sidebar } from './Sidebar';
import { useAuthGuard } from '../hooks/useAuthGuard';

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title = 'Dashboard',
}) => {
  useAuthGuard();
  const router = useRouter();

  if (router.pathname.startsWith('/dashboard') && !router.isReady) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>{title} | WhatsApp Bot</title>
      </Head>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-8">{children}</div>
        </main>
      </div>
    </>
  );
};
