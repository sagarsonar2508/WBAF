import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, showSidebar = false, title }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              🤖 WhatsApp Bot
            </h1>
            <nav className="flex items-center gap-4">
              {title && <span className="text-gray-600">{title}</span>}
            </nav>
          </div>
        </div>
      </header>

      <div className="flex">
        {showSidebar && (
          <aside className="w-64 bg-white shadow min-h-screen">
            {/* Sidebar will be populated by Sidebar component */}
          </aside>
        )}

        <main className="flex-1">
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
