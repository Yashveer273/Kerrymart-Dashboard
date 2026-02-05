// src/pages/DashboardHome.jsx
import React from 'react';
import { DollarSign, Users, ShoppingCart, Activity, MoreHorizontal, Download, Plus } from 'lucide-react';
import StatCard from '../components/StatCard';
import SimpleLineChart from '../components/SimpleLineChart';

const DashboardHome = () => (
  <div>
    <div className="page-header">
        <div>
            <h1 className="page-title">Dashboard Overview</h1>
            <p className="page-subtitle">Welcome back, here's what's happening today.</p>
        </div>
        <div className="action-buttons">
            <button className="btn btn-secondary">
                <Download size={16} /> Export
            </button>
            <button className="btn btn-primary">
                <Plus size={16} /> New Report
            </button>
        </div>
    </div>

    <div className="stats-grid">
      <StatCard title="Total Revenue" value="$45,231.89" trend="+12.5%" trendUp={true} icon={<DollarSign size={24} />} colorClass="text-yellow bg-yellow-dim" />
      <StatCard title="Active Users" value="12,345" trend="+2.1%" trendUp={true} icon={<Users size={24} />} colorClass="text-blue bg-blue-dim" />
      <StatCard title="Orders" value="1,893" trend="-0.4%" trendUp={false} icon={<ShoppingCart size={24} />} colorClass="text-orange bg-orange-dim" />
      <StatCard title="Bounce Rate" value="42.3%" trend="+8.2%" trendUp={true} icon={<Activity size={24} />} colorClass="text-pink bg-pink-dim" />
    </div>

    <div className="content-grid">
      <div className="card">
          <div className="stat-header" style={{ marginBottom: '1.5rem' }}>
            <div>
                <h3>Revenue Overview</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Monthly performance vs last year</p>
            </div>
            <button className="icon-btn"><MoreHorizontal size={20} /></button>
          </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '0.25rem' }}>Recent Transactions</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>Latest financial activity</p>
          
          <div className="transaction-list">
            
          </div>
          <button className="btn btn-secondary" style={{ marginTop: 'auto', justifyContent: 'center', width: '100%', borderColor: 'var(--border-color)' }}>
            View All Transactions
          </button>
      </div>
    </div>
  </div>
);
export default DashboardHome;