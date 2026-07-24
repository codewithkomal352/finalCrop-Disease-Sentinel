import React from 'react';
import { Link } from 'react-router-dom';
import { useGetDashboardStats } from '@workspace/api-client-react';
import DashboardLayout from '@/components/DashboardLayout';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useAuth } from '@/lib/auth';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const { user } = useAuth();
  const { data: stats, isLoading, isError } = useGetDashboardStats({
    query: { queryKey: ['dashboardStats'], enabled: !!user }
  });

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
          <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
        </div>
      </DashboardLayout>
    );
  }

  if (isError) {
    return (
      <DashboardLayout>
        <div className="alert alert-danger" role="alert">
          Failed to load dashboard statistics. Please try again later.
        </div>
      </DashboardLayout>
    );
  }

  const chartData = {
    labels: ['Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper'],
    datasets: [
      {
        label: 'Predictions',
        data: [12, 19, 3, 5, 2, 3], // Mock data since API doesn't provide breakdown by crop
        backgroundColor: '#1a6b3c',
        borderRadius: 4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true, grid: { borderDash: [2, 4] } },
      x: { grid: { display: false } }
    }
  };

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="fw-bold mb-1">Welcome back, {user?.name.split(' ')[0]}!</h2>
          <p className="text-muted mb-0">Here's what's happening on your farm today.</p>
        </div>
        <div className="d-none d-sm-flex gap-2">
          <Link to="/disease/detect" className="btn btn-primary"><i className="bi bi-camera me-2"></i> Detect Disease</Link>
          <Link to="/yield/predict" className="btn btn-outline-primary"><i className="bi bi-graph-up me-2"></i> Predict Yield</Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-soft h-100 p-3 stat-card rounded-3">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <p className="text-muted small fw-medium mb-1">Total Scans</p>
                <h3 className="fw-bold mb-0">{stats?.totalPredictions || 0}</h3>
              </div>
              <div className="bg-crop-light text-primary p-2 rounded-3">
                <i className="bi bi-camera fs-5"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-soft h-100 p-3 stat-card rounded-3" style={{ borderLeftColor: '#22c55e' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <p className="text-muted small fw-medium mb-1">Healthy Crops</p>
                <h3 className="fw-bold mb-0">{stats?.healthyCrops || 0}</h3>
              </div>
              <div className="bg-success bg-opacity-10 text-success p-2 rounded-3">
                <i className="bi bi-check-circle fs-5"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-soft h-100 p-3 stat-card rounded-3" style={{ borderLeftColor: '#ef4444' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <p className="text-muted small fw-medium mb-1">Diseases Detected</p>
                <h3 className="fw-bold mb-0">{stats?.diseasesDetected || 0}</h3>
              </div>
              <div className="bg-danger bg-opacity-10 text-danger p-2 rounded-3">
                <i className="bi bi-exclamation-triangle fs-5"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-soft h-100 p-3 stat-card rounded-3" style={{ borderLeftColor: '#f59e0b' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <p className="text-muted small fw-medium mb-1">Yield Forecasts</p>
                <h3 className="fw-bold mb-0">{stats?.yieldPredictions || 0}</h3>
              </div>
              <div className="bg-warning bg-opacity-10 text-warning p-2 rounded-3">
                <i className="bi bi-bar-chart fs-5"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Chart */}
        <div className="col-lg-7 col-xl-8">
          <div className="card border-0 shadow-soft h-100 p-4 rounded-4">
            <h5 className="fw-bold mb-4">Scans by Crop Type</h5>
            <div style={{ height: '300px' }}>
              <Bar data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Quick Actions (Mobile fallback mostly) */}
        <div className="col-lg-5 col-xl-4 d-flex flex-column gap-4">
          <div className="card border-0 shadow-soft bg-primary text-white p-4 rounded-4 flex-grow-1 position-relative overflow-hidden">
            <div className="position-relative z-1">
              <h5 className="fw-bold mb-2">Worried about a plant?</h5>
              <p className="small text-white-50 mb-4">Snap a photo and let our AI analyze it instantly.</p>
              <Link to="/disease/detect" className="btn btn-light fw-bold px-4 py-2 w-100 shadow-sm text-primary">
                Analyze Image <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
            <i className="bi bi-shield-plus position-absolute text-white opacity-10" style={{ fontSize: '10rem', right: '-10%', bottom: '-10%' }}></i>
          </div>

          <div className="card border-0 shadow-soft bg-crop-dark text-white p-4 rounded-4 flex-grow-1 position-relative overflow-hidden">
            <div className="position-relative z-1">
              <h5 className="fw-bold mb-2">Forecast your harvest</h5>
              <p className="small text-white-50 mb-4">Input conditions to estimate your crop yield.</p>
              <Link to="/yield/predict" className="btn btn-outline-light fw-bold px-4 py-2 w-100">
                Predict Yield <i className="bi bi-calculator ms-2"></i>
              </Link>
            </div>
            <i className="bi bi-graph-up-arrow position-absolute text-white opacity-10" style={{ fontSize: '10rem', right: '-10%', bottom: '-10%' }}></i>
          </div>
        </div>
      </div>

      {/* Recent Scans Table */}
      <div className="card border-0 shadow-soft mt-4 p-4 rounded-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold mb-0">Recent Analyses</h5>
          <Link to="/disease/history" className="text-decoration-none small fw-medium">View All</Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="text-muted fw-medium small text-uppercase">Date</th>
                <th className="text-muted fw-medium small text-uppercase">Crop</th>
                <th className="text-muted fw-medium small text-uppercase">Result</th>
                <th className="text-muted fw-medium small text-uppercase">Confidence</th>
                <th className="text-end text-muted fw-medium small text-uppercase">Action</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentPredictions && stats.recentPredictions.length > 0 ? (
                stats.recentPredictions.map((pred) => (
                  <tr key={pred.id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-calendar2 text-muted"></i>
                        <span className="small">{new Date(pred.createdAt).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="fw-medium">{pred.crop}</td>
                    <td>
                      {pred.status === 'Healthy' ? (
                        <span className="badge disease-badge-healthy rounded-pill py-2 px-3"><i className="bi bi-check-circle me-1"></i> Healthy</span>
                      ) : (
                        <span className="badge disease-badge-detected rounded-pill py-2 px-3"><i className="bi bi-exclamation-triangle me-1"></i> {pred.disease}</span>
                      )}
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress flex-grow-1" style={{ height: '6px', width: '60px' }}>
                          <div className={`progress-bar ${pred.confidence > 0.8 ? 'bg-success' : 'bg-warning'}`} style={{ width: `${pred.confidence * 100}%` }}></div>
                        </div>
                        <span className="small text-muted">{(pred.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="text-end">
                      <Link to={`/disease/${pred.id}`} className="btn btn-sm btn-light border">
                        View <i className="bi bi-chevron-right"></i>
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-muted">
                    No recent analyses found. Upload an image to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}