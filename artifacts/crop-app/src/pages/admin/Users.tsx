import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useGetAdminUsers } from '@workspace/api-client-react';

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  
  const { data: users, isLoading, isError } = useGetAdminUsers({
    query: { queryKey: ['adminUsers'] }
  });

  const filtered = users?.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">User Management</h2>
        <p className="text-muted mb-0">View and manage all registered farmers and administrators.</p>
      </div>

      <div className="card border-0 shadow-soft p-4 rounded-4 mb-4">
        <div className="input-group" style={{ maxWidth: '400px' }}>
          <span className="input-group-text bg-light border-end-0"><i className="bi bi-search text-muted"></i></span>
          <input 
            type="text" 
            className="form-control bg-light border-start-0" 
            placeholder="Search users..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card border-0 shadow-soft rounded-4 overflow-hidden">
        {isLoading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
        ) : isError ? (
          <div className="alert alert-danger m-4">Failed to load users.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="py-3 px-4 text-muted small fw-medium text-uppercase">Name</th>
                  <th className="py-3 text-muted small fw-medium text-uppercase">Email</th>
                  <th className="py-3 text-muted small fw-medium text-uppercase">Role</th>
                  <th className="py-3 text-muted small fw-medium text-uppercase">Joined Date</th>
                  <th className="py-3 px-4 text-end text-muted small fw-medium text-uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td className="px-4 fw-bold">{u.name}</td>
                    <td className="text-muted">{u.email}</td>
                    <td>
                      <span className={`badge px-3 py-2 rounded-pill ${u.role === 'admin' ? 'bg-primary bg-opacity-10 text-primary border border-primary' : 'bg-success bg-opacity-10 text-success border border-success'}`}>
                        {u.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="text-muted small">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 text-end">
                      <button className="btn btn-sm btn-light border"><i className="bi bi-three-dots-vertical"></i></button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-5 text-muted">No users found matching "{search}".</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}