import React, { useState, useEffect, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ShoppingBag, Package, Clock, CheckCircle, RotateCcw, XCircle } from 'lucide-react';
import './ShopView.css'; 
import { fetchAdminOrders } from '../Api';

const COLORS = {
  pending: '#fbbf24',
  delivered: '#10b981',
  returned: '#6366f1',
  cancelled: '#f43f5e',
};

const StatPill = ({ label, value, icon, borderColor, textColor = "white" }) => (
  <div className="stat-pill" style={{ borderLeft: `4px solid ${borderColor}` }}>
    <div className="pill-label">{icon} <span style={{ marginLeft: '8px' }}>{label}</span></div>
    <div className="pill-value" style={{ color: textColor }}>{value || 0}</div>
  </div>
);

const ShopView = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    pending: 0,
    delivered: 0,
    returned: 0,
    cancelled: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        const res = await fetchAdminOrders();
        // Check both common response paths
        const data = res.summary;
        if (data) {
          setStats(data);
        }
      } catch (error) {
        console.error("Error fetching admin orders:", error);
      } finally {
        setLoading(false);
      }
    };
    getDashboardData();
  }, []);

  // The chart now derives data EXCLUSIVELY from the stats state
  const chartData = useMemo(() => [
    { name: 'Pending', value: stats.pendingOrders || 0, color: COLORS.pending },
    { name: 'Delivered', value: stats.deliveredOrders || 0, color: COLORS.delivered },
    { name: 'Returned', value: stats.returnedOrders || 0, color: COLORS.returned },
    { name: 'Cancelled', value: stats.cancelledOrders || 0, color: COLORS.cancelled },
  ], [stats]);

  if (loading) {
    return (
      <div className="dashboard-loader">
        <div className="spinner"></div>
        <p>Loading Analytics...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="max-width-wrapper">
        
        <header className="header2">
          <h1 className='page-title'>Sale Analytics</h1>
          <p className='page-subtitle'>Real-time overview of your store's performance</p>
        </header>

        <div className="stat-grid">
          <StatPill label="Total Orders" value={stats.totalOrders} icon={<ShoppingBag size={14}/>} borderColor="#6366f1" />
          <StatPill label="Total Products" value={stats.totalProducts} icon={<Package size={14}/>} borderColor="#94a3b8" />
          <StatPill label="Pending" value={stats.pendingOrders} icon={<Clock size={14}/>} borderColor="#fbbf24" textColor="#fbbf24" />
          <StatPill label="Delivered" value={stats.deliveredOrders} icon={<CheckCircle size={14}/>} borderColor="#10b981" textColor="#10b981" />
          <StatPill label="Returned" value={stats.returnedOrders} icon={<RotateCcw size={14}/>} borderColor="#818cf8" textColor="#818cf8" />
          <StatPill label="Cancelled" value={stats.cancelledOrders} icon={<XCircle size={14}/>} borderColor="#f43f5e" textColor="#f43f5e" />
        </div>

        <div className="chart-card">
          <h2>Order Status Distribution</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%" cy="50%"
                  innerRadius={70} outerRadius={100}
                  paddingAngle={8} dataKey="value" stroke="none"
                  animationBegin={0}
                  animationDuration={1200}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  formatter={(value) => <span style={{color: '#94a3b8', marginLeft: '8px'}}>{value}</span>} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="table-wrapper2">
            <table className="analytics-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Count</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((item) => (
                  <tr key={item.name}>
                    <td>
                      <div className="status-cell">
                        <div className="dot" style={{ backgroundColor: item.color }} />
                        <span>{item.name}</span>
                      </div>
                    </td>
                    <td className="count-cell">{item.value}</td>
                    <td style={{color: '#64748b'}}>
                      {stats.totalOrders > 0 
                        ? ((item.value / stats.totalOrders) * 100).toFixed(1) 
                        : "0.0"}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopView;