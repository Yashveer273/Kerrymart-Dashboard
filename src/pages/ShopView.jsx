import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ShoppingBag, Package, Clock, CheckCircle, RotateCcw, XCircle } from 'lucide-react';
import './ShopView.css'; // Importing our new CSS file

const STATIC_STATS = {
  totalOrders: 150,
  totalProducts: 42,
  pending: 25,
  delivered: 85,
  returned: 12,
  cancelled: 28
};

const COLORS = {
  pending: '#fbbf24',
  delivered: '#10b981',
  returned: '#6366f1',
  cancelled: '#f43f5e',
};

const StatPill = ({ label, value, icon, borderColor, textColor = "white" }) => (
  <div className="stat-pill" style={{ borderLeftColor: borderColor }}>
    <div className="pill-label">{icon} {label}</div>
    <div className="pill-value" style={{ color: textColor }}>{value}</div>
  </div>
);

const ShopView = () => {
  const chartData = useMemo(() => [
    { name: 'Pending', value: STATIC_STATS.pending, color: COLORS.pending },
    { name: 'Delivered', value: STATIC_STATS.delivered, color: COLORS.delivered },
    { name: 'Returned', value: STATIC_STATS.returned, color: COLORS.returned },
    { name: 'Cancelled', value: STATIC_STATS.cancelled, color: COLORS.cancelled },
  ], []);

  return (
    <div className="dashboard-container">
      <div className="max-width-wrapper">
        
        <header className="header2">
          <h1 className='page-title'>Shop Analytics</h1>
          <p className='page-subtitle'>Real-time overview of your store's performance</p>
        </header>

        <div className="stat-grid">
          <StatPill label="Total Orders" value={STATIC_STATS.totalOrders} icon={<ShoppingBag size={14}/>} borderColor="#6366f1" />
          <StatPill label="Total Products" value={STATIC_STATS.totalProducts} icon={<Package size={14}/>} borderColor="#94a3b8" />
          <StatPill label="Pending" value={STATIC_STATS.pending} icon={<Clock size={14}/>} borderColor="#fbbf24" textColor="#fbbf24" />
          <StatPill label="Delivered" value={STATIC_STATS.delivered} icon={<CheckCircle size={14}/>} borderColor="#10b981" textColor="#10b981" />
          <StatPill label="Returned" value={STATIC_STATS.returned} icon={<RotateCcw size={14}/>} borderColor="#818cf8" textColor="#818cf8" />
          <StatPill label="Cancelled" value={STATIC_STATS.cancelled} icon={<XCircle size={14}/>} borderColor="#f43f5e" textColor="#f43f5e" />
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
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Legend verticalAlign="bottom" height={36} formatter={(value) => <span style={{color: '#94a3b8', marginLeft: '8px'}}>{value}</span>} />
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
                      {((item.value / STATIC_STATS.totalOrders) * 100).toFixed(1)}%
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