import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGetDiseaseById } from '@workspace/api-client-react';
import DashboardLayout from '@/components/DashboardLayout';

export default function DiseaseDetail() {
  const { id } = useParams<{ id: string }>();
  
  const { data: result, isLoading, isError } = useGetDiseaseById(id || '', {
    query: { enabled: !!id, queryKey: ['diseaseById', id] }
  });

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
          <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
        </div>
      </DashboardLayout>
    );
  }

  if (isError || !result) {
    return (
      <DashboardLayout>
        <div className="alert alert-danger">Report not found or could not be loaded.</div>
        <Link to="/disease/history" className="btn btn-outline-secondary"><i className="bi bi-arrow-left me-2"></i>Back to History</Link>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom d-print-none">
        <div>
          <Link to="/disease/history" className="text-decoration-none text-muted small d-flex align-items-center gap-1 mb-2 hover-primary">
            <i className="bi bi-arrow-left"></i> Back to History
          </Link>
          <h2 className="fw-bold mb-0">Analysis Report</h2>
        </div>
        <div className="d-flex gap-2">
          <button onClick={() => window.print()} className="btn btn-outline-secondary bg-white shadow-sm">
            <i className="bi bi-printer me-2"></i> Print
          </button>
          <Link to="/disease/detect" className="btn btn-primary shadow-sm">
            <i className="bi bi-camera me-2"></i> New Scan
          </Link>
        </div>
      </div>

      <div className="row g-4">
        {/* Left column: Image & Metadata */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-soft p-4 rounded-4 h-100">
            <div className="rounded-4 overflow-hidden bg-light border mb-4 d-flex align-items-center justify-content-center" style={{ aspectRatio: '1/1' }}>
              {result.imageUrl ? (
                <img src={result.imageUrl} alt="Crop scan" className="w-100 h-100 object-fit-cover" />
              ) : (
                <div className="text-center text-muted p-4">
                  <i className="bi bi-image" style={{ fontSize: '4rem' }}></i>
                  <p className="mt-2 small">Original image unavailable</p>
                </div>
              )}
            </div>

            <h5 className="fw-bold mb-3 border-bottom pb-2">Scan Details</h5>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
              <li className="d-flex justify-content-between align-items-center">
                <span className="text-muted small"><i className="bi bi-calendar2 me-2"></i>Date</span>
                <span className="fw-medium text-dark">{new Date(result.createdAt).toLocaleDateString()}</span>
              </li>
              <li className="d-flex justify-content-between align-items-center">
                <span className="text-muted small"><i className="bi bi-clock me-2"></i>Time</span>
                <span className="fw-medium text-dark">{new Date(result.createdAt).toLocaleTimeString()}</span>
              </li>
              <li className="d-flex justify-content-between align-items-center">
                <span className="text-muted small"><i className="bi bi-flower1 me-2"></i>Crop Type</span>
                <span className="badge bg-light text-dark border px-2 py-1">{result.crop}</span>
              </li>
              <li className="d-flex justify-content-between align-items-center">
                <span className="text-muted small"><i className="bi bi-upc-scan me-2"></i>Report ID</span>
                <span className="text-muted font-monospace small">{result.id.substring(0,8)}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right column: Results & Recommendations */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-soft p-0 rounded-4 overflow-hidden mb-4 h-100 d-flex flex-column">
            {/* Header banner */}
            <div className={`p-4 p-md-5 text-white ${result.status === 'Healthy' ? 'bg-success' : 'bg-danger'}`}>
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
                <h2 className="display-6 fw-bold mb-0">
                  {result.status === 'Healthy' ? 'Healthy Plant' : result.disease}
                </h2>
                <div className="bg-white bg-opacity-25 px-3 py-2 rounded-pill fw-medium d-inline-flex align-items-center gap-2 align-self-start">
                  <i className="bi bi-bullseye"></i> {(result.confidence * 100).toFixed(1)}% Confidence
                </div>
              </div>
              <p className="lead mb-0 opacity-75">
                {result.status === 'Healthy' 
                  ? 'Great news! No signs of disease were detected in this image.' 
                  : 'Action required. Please review the recommendations below.'}
              </p>
            </div>

            <div className="p-4 p-md-5 bg-white flex-grow-1">
              {result.status !== 'Healthy' ? (
                <div className="row g-4">
                  <div className="col-12">
                    <h5 className="fw-bold text-dark d-flex align-items-center gap-2 pb-2 border-bottom">
                      <i className="bi bi-eye text-primary"></i> Identified Symptoms
                    </h5>
                    <p className="text-muted">{result.symptoms}</p>
                  </div>
                  
                  <div className="col-md-6">
                    <h5 className="fw-bold text-dark d-flex align-items-center gap-2 pb-2 border-bottom">
                      <i className="bi bi-virus text-danger"></i> Suspected Causes
                    </h5>
                    <p className="text-muted">{result.causes}</p>
                  </div>

                  <div className="col-md-6">
                    <h5 className="fw-bold text-dark d-flex align-items-center gap-2 pb-2 border-bottom">
                      <i className="bi bi-shield-check text-success"></i> Future Prevention
                    </h5>
                    <p className="text-muted">{result.prevention}</p>
                  </div>

                  <div className="col-12 mt-4">
                    <div className="card bg-warning bg-opacity-10 border-warning border-opacity-25 p-4 rounded-4">
                      <h5 className="fw-bold text-dark d-flex align-items-center gap-2 mb-3">
                        <i className="bi bi-prescription2 text-warning fs-4"></i> Recommended Action Plan
                      </h5>
                      <p className="text-dark mb-0 lh-lg">{result.remedies}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-5">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '5rem' }}></i>
                  <h3 className="fw-bold mt-4">Your crop is thriving!</h3>
                  <p className="text-muted max-w-2xl mx-auto mt-2">
                    Our AI model analyzed the uploaded image and found no visual indicators of common plant diseases. Continue maintaining your current agricultural practices.
                  </p>
                  <div className="mt-5 text-start border rounded-4 p-4 bg-light">
                    <h5 className="fw-bold mb-3"><i className="bi bi-info-circle text-primary me-2"></i>General Maintenance Tips</h5>
                    <ul className="text-muted mb-0 lh-lg">
                      <li>Ensure proper drainage and avoid waterlogging.</li>
                      <li>Maintain balanced soil nutrition through regular testing.</li>
                      <li>Remove any dead leaves or debris from the base of the plant to prevent future fungal growth.</li>
                      <li>Scan regularly as environmental conditions change.</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}