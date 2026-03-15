import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <Sidebar />
      <main
        className="flex-1"
        style={{
          marginLeft: 'var(--sidebar-width)',
          minHeight: '100vh',
        }}
      >
        {children}
      </main>
    </div>
  );
}
