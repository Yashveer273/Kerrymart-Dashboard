// src/components/StatusBadge.jsx
import React from 'react';

const StatusBadge = ({ status }) => {
  const styles = {
    Completed: 'bg-emerald-500/10 text-emerald-400',
    Pending: 'bg-yellow-500/10 text-yellow-400',
    Failed: 'bg-rose-500/10 text-rose-400',
    Active: 'bg-blue-500/10 text-blue-400',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || 'bg-slate-500/10 text-slate-400'}`}>
      {status}
    </span>
  );
};
export default StatusBadge;