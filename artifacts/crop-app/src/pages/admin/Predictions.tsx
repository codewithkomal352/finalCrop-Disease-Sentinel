import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useGetAdminPredictions } from '@workspace/api-client-react';

export default function AdminPredictions() {
  const [search, setSearch] = useState('');
  
  const { data: predictions, isLoading, isError } = useGetAdminPredictions({
    query: { queryKey: ['adminPredictions'] }
  });

  const filtered = predictions?.filter(p => 
    p.crop.toLowerCase().includes(search.toLowerCase()) || 
    p.disease.toLowerCase().includes(search.toLowerCase()) ||
    (p.userId && p.userId.toLowerCase().includes(search.toLowerCase()))
  ) || [];

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">System Predictions</h2>
        <p className="text-muted mb-0">Global log of all disease scans across the platform.</p>
      </div>

      <div className="card border-0 shadow-soft p-4 rounded-4 mb-4">
        <div className="input-group" style={{ maxWidth: '400px' }}>
          <span className="input-group-text bg-light border-end-0"><i className="bi bi-search text-muted"></i></span>
          <input 
            type="text" 
            className="form-control bg-light border-start-0" 
            placeholder="Search by crop, disease, or User ID..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card border-0 shadow-soft rounded-4 overflow-hidden">
        {isLoading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
        ) : isError ? (
          <div className="alert alert-danger m-4">Failed to load predictions.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 text-nowrap">
              <thead className="table-light">
                <tr>
                  <th className="py-3 px-4 text-muted small fw-medium text-uppercase">Date</th>
                  <th className="py-3 text-muted small fw-medium text-uppercase">Farmer ID</th>
                  <th className="py-3 text-muted small fw-medium text-uppercase">Crop</th>
                  <th className="py-3 text-muted small fw-medium text-uppercase">Result</th>
                  <th className="py-3 text-muted small fw-medium text-uppercase">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>
                    <td className="px-4">
                      <div className="fw-medium">{new Date(p.createdAt).toLocaleDateString()}</div>
                      <div className="small text-muted">{new Date(p.createdAt).toLocaleTimeString()}</div>
                    </td>
                    <td>
                      <span className="text-muted font-monospace small bg-light p-1 rounded border">{p.userId?.substring(0,8) || 'Unknown'}</span>
                    </td>
                    <td>
                      <span className="fw-bold">{p.crop}</span>
                    </td>
                    <td>
                      {p.status === 'Healthy' ? (
                        <span className="text-success fw-medium"><i className="bi bi-check-circle me-1"></i> Healthy</span>
                      ) : (
                        <span className="text-danger fw-medium"><i className="bi bi-exclamation-triangle me-1"></i> {p.disease}</span>
                      )}
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress flex-grow-1" style={{ height: '6px', width: '60px' }}>
                          <div className="progress-bar bg-primary" style={{ width: `${p.confidence * 100}%` }}></div>
                        </div>
                        <span className="small text-muted">{(p.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-5 text-muted">No predictions found.</td>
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