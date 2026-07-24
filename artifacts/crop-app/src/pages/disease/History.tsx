import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { useGetDiseaseHistory } from '@workspace/api-client-react';

export default function DiseaseHistory() {
  const [search, setSearch] = useState('');
  const [filterCrop, setFilterCrop] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const { data: history, isLoading, isError } = useGetDiseaseHistory({
    query: { queryKey: ['diseaseHistory'] }
  });

  const crops = ['All', 'Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper'];
  const statuses = ['All', 'Healthy', 'Disease Detected'];

  const filteredHistory = history?.filter(item => {
    const matchSearch = item.disease.toLowerCase().includes(search.toLowerCase()) || item.crop.toLowerCase().includes(search.toLowerCase());
    const matchCrop = filterCrop === 'All' || item.crop === filterCrop;
    const matchStatus = filterStatus === 'All' || item.status === filterStatus;
    return matchSearch && matchCrop && matchStatus;
  }) || [];

  return (
    <DashboardLayout>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Disease Scan History</h2>
          <p className="text-muted mb-0">Track and monitor your past crop analyses.</p>
        </div>
        <Link to="/disease/detect" className="btn btn-primary shadow-sm">
          <i className="bi bi-camera me-2"></i> New Scan
        </Link>
      </div>

      <div className="card border-0 shadow-soft p-4 rounded-4 mb-4">
        <div className="row g-3">
          <div className="col-lg-6">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0 text-muted"><i className="bi bi-search"></i></span>
              <input 
                type="text" 
                className="form-control border-start-0 bg-light focus-ring-none" 
                placeholder="Search by crop or disease..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <select className="form-select bg-light" value={filterCrop} onChange={e => setFilterCrop(e.target.value)}>
              {crops.map(c => <option key={c} value={c}>{c === 'All' ? 'All Crops' : c}</option>)}
            </select>
          </div>
          <div className="col-md-6 col-lg-3">
            <select className="form-select bg-light" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : isError ? (
        <div className="alert alert-danger">Failed to load history.</div>
      ) : filteredHistory.length === 0 ? (
        <div className="card border-0 shadow-soft text-center py-5 rounded-4">
          <i className="bi bi-inbox fs-1 text-muted mb-3"></i>
          <h5 className="fw-bold">No predictions found</h5>
          <p className="text-muted mb-4">You haven't scanned any crops that match these filters.</p>
          <div>
            {history?.length === 0 ? (
               <Link to="/disease/detect" className="btn btn-outline-primary px-4">Detect Your First Crop</Link>
            ) : (
               <button className="btn btn-outline-secondary px-4" onClick={() => { setSearch(''); setFilterCrop('All'); setFilterStatus('All'); }}>Clear Filters</button>
            )}
          </div>
        </div>
      ) : (
        <div className="card border-0 shadow-soft rounded-4 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="py-3 px-4 text-muted fw-medium small text-uppercase">Date</th>
                  <th className="py-3 text-muted fw-medium small text-uppercase">Crop</th>
                  <th className="py-3 text-muted fw-medium small text-uppercase">Result</th>
                  <th className="py-3 text-muted fw-medium small text-uppercase">Confidence</th>
                  <th className="py-3 px-4 text-end text-muted fw-medium small text-uppercase">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4">
                      <div className="d-flex align-items-center gap-2">
                        <div className="bg-light p-2 rounded text-muted">
                          <i className="bi bi-calendar2"></i>
                        </div>
                        <div>
                          <div className="fw-medium text-dark">{new Date(item.createdAt).toLocaleDateString()}</div>
                          <div className="small text-muted">{new Date(item.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border"><i className="bi bi-flower1 text-primary me-1"></i> {item.crop}</span>
                    </td>
                    <td>
                      {item.status === 'Healthy' ? (
                        <span className="badge disease-badge-healthy rounded-pill py-2 px-3"><i className="bi bi-check-circle me-1"></i> Healthy</span>
                      ) : (
                        <div>
                          <span className="badge disease-badge-detected rounded-pill py-2 px-3 mb-1"><i className="bi bi-exclamation-triangle me-1"></i> Disease Detected</span>
                          <div className="small fw-bold text-dark mt-1">{item.disease}</div>
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress flex-grow-1" style={{ height: '6px', width: '80px' }}>
                          <div className={`progress-bar ${item.confidence > 0.8 ? 'bg-success' : 'bg-warning'}`} style={{ width: `${item.confidence * 100}%` }}></div>
                        </div>
                        <span className="small text-muted fw-medium">{(item.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="px-4 text-end">
                      <Link to={`/disease/${item.id}`} className="btn btn-sm btn-light border shadow-sm">
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}