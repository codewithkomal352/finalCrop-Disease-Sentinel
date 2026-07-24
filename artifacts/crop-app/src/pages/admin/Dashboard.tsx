import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useGetAdminStats } from '@workspace/api-client-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function AdminDashboard() {
  const { data: stats, isLoading, isError } = useGetAdminStats({
    query: { queryKey: ['adminStats'] }
  });

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="d-flex justify-content-center py-5"><div className="spinner-border text-primary" /></div>
      </DashboardLayout>
    );
  }

  if (isError || !stats) {
    return (
      <DashboardLayout>
        <div className="alert alert-danger">Failed to load admin stats.</div>
      </DashboardLayout>
    );
  }

  const diseaseLabels = stats.commonDiseases.map(d => d.disease);
  const diseaseData = stats.commonDiseases.map(d => d.count);
  const bgColors = ['#1a6b3c', '#22c55e', '#f59e0b', '#ef4444', '#3b82f6'];

  const doughnutData = {
    labels: diseaseLabels.length > 0 ? diseaseLabels : ['None'],
    datasets: [{
      data: diseaseData.length > 0 ? diseaseData : [1],
      backgroundColor: diseaseLabels.length > 0 ? bgColors : ['#e2e8f0'],
      borderWidth: 0
    }]
  };

  const barData = {
    labels: ['Disease Scans', 'Yield Forecasts'],
    datasets: [{
      label: 'Total Usage',
      data: [stats.totalDiseasePredictions, stats.totalYieldPredictions],
      backgroundColor: ['#22c55e', '#f59e0b'],
      borderRadius: 6
    }]
  };

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Platform Overview</h2>
        <p className="text-muted mb-0">System-wide metrics and user activity.</p>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-xl-3">
          <div className="card admin-stat border-0 shadow-soft bg-primary text-white p-4 h-100">
            <h6 className="opacity-75 mb-3 fw-bold text-uppercase small tracking-wide">Total Users</h6>
            <div className="d-flex align-items-center justify-content-between">
              <h2 className="display-5 fw-bold mb-0">{stats.totalUsers}</h2>
              <i className="bi bi-people fs-1 opacity-50"></i>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card admin-stat border-0 shadow-soft bg-white p-4 h-100">
            <h6 className="text-muted mb-3 fw-bold text-uppercase small tracking-wide">Total Scans</h6>
            <div className="d-flex align-items-center justify-content-between">
              <h2 className="display-5 fw-bold text-dark mb-0">{stats.totalDiseasePredictions}</h2>
              <div className="bg-success bg-opacity-10 text-success p-2 rounded"><i className="bi bi-camera fs-4"></i></div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card admin-stat border-0 shadow-soft bg-white p-4 h-100">
            <h6 className="text-muted mb-3 fw-bold text-uppercase small tracking-wide">Yield Forecasts</h6>
            <div className="d-flex align-items-center justify-content-between">
              <h2 className="display-5 fw-bold text-dark mb-0">{stats.totalYieldPredictions}</h2>
              <div className="bg-warning bg-opacity-10 text-warning p-2 rounded"><i className="bi bi-graph-up fs-4"></i></div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="card admin-stat border-0 shadow-soft bg-white p-4 h-100">
            <h6 className="text-muted mb-3 fw-bold text-uppercase small tracking-wide">Avg Health Rate</h6>
            <div className="d-flex align-items-center justify-content-between">
              <h2 className="display-5 fw-bold text-dark mb-0">87<span className="fs-4 text-muted">%</span></h2>
              <div className="bg-info bg-opacity-10 text-info p-2 rounded"><i className="bi bi-heart-pulse fs-4"></i></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-soft p-4 rounded-4 h-100">
            <h5 className="fw-bold mb-4">Common Diseases</h5>
            <div className="d-flex justify-content-center" style={{ height: '250px' }}>
              <Doughnut data={doughnutData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right' } } }} />
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="card border-0 shadow-soft p-4 rounded-4 h-100">
            <h5 className="fw-bold mb-4">Feature Usage</h5>
            <div style={{ height: '250px' }}>
              <Bar data={barData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-soft p-4 rounded-4">
        <h5 className="fw-bold mb-4">Newest Users</h5>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="text-muted small fw-medium">User</th>
                <th className="text-muted small fw-medium">Email</th>
                <th className="text-muted small fw-medium">Role</th>
                <th className="text-muted small fw-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentUsers.map(user => (
                <tr key={user.id}>
                  <td className="fw-medium">{user.name}</td>
                  <td className="text-muted">{user.email}</td>
                  <td>
                    <span className={`badge ${user.role === 'admin' ? 'bg-primary' : 'bg-secondary'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="text-muted small">{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}