import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { useAuth } from '@/lib/auth';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex fade-in" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>
        {/* Top Header */}
        <header className="bg-white border-bottom shadow-sm px-4 py-3 d-flex align-items-center justify-content-between sticky-top z-1">
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-light d-lg-none p-2 border" onClick={() => setSidebarOpen(true)}>
              <i className="bi bi-list fs-5"></i>
            </button>
            <h5 className="mb-0 d-none d-sm-block fw-bold text-dark">
              {user?.role === 'admin' ? 'Admin Portal' : 'Farmer Dashboard'}
            </h5>
          </div>
          
          <div className="d-flex align-items-center gap-4">
            <button className="btn btn-light rounded-circle p-2 position-relative border border-0 bg-transparent text-secondary hover-bg-light">
              <i className="bi bi-bell fs-5"></i>
              <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle" style={{ marginTop: '8px', marginLeft: '-8px'}}>
                <span className="visually-hidden">New alerts</span>
              </span>
            </button>
            <div className="d-flex align-items-center gap-2">
              <div className="text-end d-none d-md-block">
                <div className="fw-semibold lh-1">{user?.name || 'User'}</div>
                <small className="text-muted text-capitalize">{user?.role || 'Farmer'}</small>
              </div>
              <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold shadow-sm" style={{ width: '40px', height: '40px' }}>
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow-1 p-3 p-md-4 overflow-auto">
          <div className="container-fluid max-w-100">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}