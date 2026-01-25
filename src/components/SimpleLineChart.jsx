// src/components/SimpleLineChart.jsx
import React from 'react';

const SimpleLineChart = ({ data, color = "#fbbf24", height = 300 }) => {
  if (!data || data.length === 0) return null;

  const padding = 40;
  const width = 800;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = 0;

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * chartWidth + padding;
    const y = height - ((d.value - minValue) / (maxValue - minValue)) * chartHeight - padding;
    return `${x},${y}`;
  }).join(' ');

  const fillPath = `${padding},${height - padding} ${points} ${chartWidth + padding},${height - padding}`;

  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line key={t} x1={padding} y1={padding + t * chartHeight} x2={width - padding} y2={padding + t * chartHeight} stroke="#334155" strokeDasharray="4" strokeWidth="1" />
        ))}
        {[0, 0.5, 1].map((t) => (
           <text key={`y-${t}`} x={padding - 10} y={height - padding - t * chartHeight} fill="#94a3b8" fontSize="12" textAnchor="end" alignmentBaseline="middle">
             ${Math.round((minValue + t * (maxValue - minValue)) / 1000)}k
           </text>
        ))}
        {data.map((d, i) => i % 2 === 0 && (
          <text key={`x-${i}`} x={(i / (data.length - 1)) * chartWidth + padding} y={height - 10} fill="#94a3b8" fontSize="12" textAnchor="middle">{d.label}</text>
        ))}
        <path d={`M${fillPath} Z`} fill={color} fillOpacity="0.1" />
        <polyline points={points} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => {
             const x = (i / (data.length - 1)) * chartWidth + padding;
             const y = height - ((d.value - minValue) / (maxValue - minValue)) * chartHeight - padding;
             return (
               <circle key={i} cx={x} cy={y} r="4" fill="#1e293b" stroke={color} strokeWidth="2" className="hover:r-6 transition-all cursor-pointer">
                 <title>{d.label}: ${d.value}</title>
               </circle>
             );
        })}
      </svg>
    </div>
  );
};
export default SimpleLineChart;
