// src/pages/AnalyticsView.jsx
import React from 'react';
import SimpleLineChart from '../components/SimpleLineChart';
import { ANALYTICS_DATA } from '../data/mockData';

const AnalyticsView = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center mb-8">
      <div>
          <h1 className="text-2xl font-bold text-white">Deep Dive Analytics</h1>
          <p className="text-slate-400 mt-1">Detailed performance metrics.</p>
      </div>
      <div className="flex gap-2">
         <button className="px-3 py-1.5 bg-slate-800 text-slate-300 text-sm rounded-lg border border-slate-700">Weekly</button>
         <button className="px-3 py-1.5 bg-yellow-400 text-slate-900 text-sm font-bold rounded-lg">Monthly</button>
      </div>
    </div>
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
       <h3 className="text-lg font-bold text-white mb-4">Traffic Source</h3>
       <div className="h-64"><SimpleLineChart data={ANALYTICS_DATA} color="#3b82f6" /></div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
         <h3 className="text-lg font-bold text-white mb-4">User Retention</h3>
         <div className="flex items-center justify-center h-48 text-slate-500">[Heatmap Placeholder]</div>
      </div>
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
         <h3 className="text-lg font-bold text-white mb-4">Device Breakdown</h3>
         <div className="space-y-4">
            <div className="flex justify-between text-sm text-slate-300"><span>Mobile</span><span className="text-white font-bold">65%</span></div>
            <div className="w-full bg-slate-700 rounded-full h-2"><div className="bg-yellow-400 h-2 rounded-full" style={{ width: '65%' }}></div></div>
            <div className="flex justify-between text-sm text-slate-300"><span>Desktop</span><span className="text-white font-bold">25%</span></div>
            <div className="w-full bg-slate-700 rounded-full h-2"><div className="bg-blue-400 h-2 rounded-full" style={{ width: '25%' }}></div></div>
            <div className="flex justify-between text-sm text-slate-300"><span>Tablet</span><span className="text-white font-bold">10%</span></div>
            <div className="w-full bg-slate-700 rounded-full h-2"><div className="bg-purple-400 h-2 rounded-full" style={{ width: '10%' }}></div></div>
         </div>
      </div>
    </div>
  </div>
);
export default AnalyticsView;
