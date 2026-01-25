// src/components/StatCard.jsx
import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, trend, trendUp, icon, colorClass }) => (
  <div className="card">
      <div className="stat-header">
          {/* We use inline style or helper classes from App.css for colors */}
          <div className={`stat-icon ${colorClass}`}>
              {icon}
          </div>
          <span className={`stat-trend ${trendUp ? 'trend-up' : 'trend-down'}`}>
              {trend} {trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          </span>
      </div>
      <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{title}</h3>
      <p className="stat-value">{value}</p>
  </div>
);
export default StatCard;