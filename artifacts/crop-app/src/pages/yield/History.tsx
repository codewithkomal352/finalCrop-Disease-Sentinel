import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useGetYieldHistory } from '@workspace/api-client-react';

export default function YieldHistory() {
  const [search, setSearch] = useState('');
  const [filterCrop, setFilterCrop] = useState('All');

  const { data: history, isLoading, isError } = useGetYieldHistory({
    query: { queryKey: ['yieldHistory'] }
  });

  const crops = ['All', 'Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper', 'Wheat', 'Rice'];

  const filteredHistory = history?.filter(item => {
    const matchSearch = item.crop.toLowerCase().includes(search.toLowerCase());
    const matchCrop = filterCrop === 'All' || item.crop === filterCrop;
    return matchSearch && matchCrop;
  }) || [];

  return (
    <DashboardLayout>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Yield Forecast History</h2>
          <p className="text-muted mb-0">Review past predictions to optimize future planting.</p>
        </div>
      </div>

      <div className="card border-0 shadow-soft p-4 rounded-4 mb-4">
        <div className="row g-3">
          <div className="col-lg-8">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0 text-muted"><i className="bi bi-search"></i></span>
              <input 
                type="text" 
                className="form-control border-start-0 bg-light focus-ring-none" 
                placeholder="Search forecasts..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-lg-4">
            <select className="form-select bg-light" value={filterCrop} onChange={e => setFilterCrop(e.target.value)}>
              {crops.map(c => <option key={c} value={c}>{c === 'All' ? 'All Crops' : c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
        </div>
      ) : isError ? (
        <div className="alert alert-danger">Failed to load history.</div>
      ) : filteredHistory.length === 0 ? (
        <div className="card border-0 shadow-soft text-center py-5 rounded-4">
          <i className="bi bi-clipboard-data fs-1 text-muted mb-3 d-block"></i>
          <h5 className="fw-bold">No yield records found</h5>
          <p className="text-muted mb-0">Run a prediction to start building your history.</p>
        </div>
      ) : (
        <div className="row g-4">
          {filteredHistory.map((item) => (
            <div className="col-md-6 col-xl-4" key={item.id}>
              <div className="card border-0 shadow-soft h-100 rounded-4 overflow-hidden fade-in">
                <div className="card-header bg-white border-bottom p-4 d-flex justify-content-between align-items-center">
                  <span className="badge bg-light text-dark border px-3 py-2 rounded-pill"><i className="bi bi-flower1 text-primary me-1"></i> {item.crop}</span>
                  <span className="small text-muted fw-medium">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="card-body p-4 text-center">
                  <h1 className="display-4 fw-bold text-crop-green mb-0">{item.predictedYield.toFixed(1)}</h1>
                  <p className="text-muted small fw-bold text-uppercase tracking-wide">Tons / Acre</p>
                  
                  <div className="d-flex justify-content-between text-muted small mt-4 px-3 py-2 bg-light rounded-3">
                    <span><i className="bi bi-rulers me-1"></i> {item.landArea} acres</span>
                    <span><i className="bi bi-droplet me-1"></i> {item.rainfall}mm rain</span>
                  </div>
                </div>
                <div className="card-footer bg-white border-top p-3 text-center text-muted small">
                  Confidence: <strong className="text-dark">{(item.confidence * 100).toFixed(1)}%</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}