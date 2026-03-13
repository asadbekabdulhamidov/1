import React from 'react';
import { redirect } from 'next/navigation';

import Sidebar from '@/src/components/layouts/Sidebar';

function AdminLayout({ children }: { children: React.ReactNode }) {
  const isLoggedIn = true; // keyin token bilan tekshiriladi

  if (!isLoggedIn) {
    redirect('/auth/login');
  }
  return (
    <div className="flex">
      <aside>
        <Sidebar />
      </aside>
      <main>{children}</main>
    </div>
  );
}

export default AdminLayout;
