import React, { useState, useEffect } from 'react';
import { Users, DollarSign, FolderKanban, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  // In a real app, fetch these from /api/dashboard-stats
  const stats = [
    { label: 'Total Members', value: '1,245', icon: <Users className="text-primary-color" size={24} /> },
    { label: 'Pending KYC', value: '38', icon: <Users className="text-warning" size={24} /> },
    { label: 'Active Projects', value: '12', icon: <FolderKanban className="text-success" size={24} /> },
    { label: 'Total Investments', value: '$450,000', icon: <DollarSign className="text-primary-color" size={24} /> },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard Overview</h1>
        <p className="text-secondary">Welcome back, Admin.</p>
      </div>

      <div className="stat-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card flex flex-col justify-between" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{stat.label}</span>
              {stat.icon}
            </div>
            <div className="stat-value">{stat.value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <TrendingUp size={14} /> +12% this month
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card mt-4" style={{ marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Recent System Activity</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Activity log will be implemented here (e.g. recent investments, payments, and system alerts).</p>
      </div>
    </div>
  );
};

export default Dashboard;
