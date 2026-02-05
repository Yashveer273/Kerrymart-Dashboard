import React, { useState, useEffect, useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { 
  Users, ShoppingBag, MoreHorizontal, DollarSign, ChevronDown
} from 'lucide-react';

// --- IMPORT YOUR API ---
import { fetchAnalyticsOverview, fetchAnalyticsTimeline } from '../Api';

// ==========================================
// 🎨 STYLES & UI CONFIG
// ==========================================
const styles = {
  container: { padding: '24px', backgroundColor: '#0f172a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif', paddingBottom: '80px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title: { fontSize: '24px', fontWeight: '800', margin: 0 },
  subtitle: { fontSize: '13px', color: '#94a3b8', margin: 0 },
  iconBtn: { background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '10px', color: '#cbd5e1', cursor: 'pointer' },
  sectionTitle: { fontSize: '14px', fontWeight: '600', color: '#94a3b8', marginBottom: '12px', marginTop: '24px', textTransform: 'uppercase', letterSpacing: '1px' },
  
  // Widget Card
  widgetCard: { 
    background: '#1e293b', borderRadius: '24px', padding: '16px', 
    border: '1px solid #334155', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    display: 'flex', flexDirection: 'column', height: '100%', minHeight: '220px', position: 'relative'
  },
  
  // Tabs & Controls
  timeTabsContainer: { display: 'flex', background: '#334155', borderRadius: '12px', padding: '4px', gap: '2px', overflowX: 'auto' },
  timeTab: (isActive) => ({
    flex: 1, padding: '10px 0', borderRadius: '10px', border: 'none', fontSize: '12px', fontWeight: '700', cursor: 'pointer',
    background: isActive ? '#0f172a' : 'transparent', color: isActive ? '#fff' : '#94a3b8', transition: 'all 0.2s ease', minWidth: '40px'
  }),
  filterPanel: { marginTop: '12px', padding: '16px', background: '#1e293b', borderRadius: '16px', border: '1px solid #334155' },
  filterChip: (isActive) => ({
    padding: '6px 12px', fontSize: '11px', fontWeight: '700', borderRadius: '8px', border: 'none', cursor: 'pointer', textTransform: 'uppercase', marginRight: '8px',
    // eslint-disable-next-line no-dupe-keys
    background: isActive ? '#3b82f6' : '#0f172a', color: isActive ? 'white' : '#94a3b8', border: isActive ? 'none' : '1px solid #334155'
  }),
  dropdown: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', 
    background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: 'white', fontSize: '13px', cursor: 'pointer', position: 'relative'
  },
  selectOverlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' },
  
  // Badge
  cornerBadge: {
    position: 'absolute', top: '16px', right: '16px',
    background: 'rgba(255, 255, 255, 0.05)', border: '1px solid #334155',
    padding: '4px 8px', borderRadius: '6px', fontSize: '10px', color: '#94a3b8', fontWeight: '600', whiteSpace: 'nowrap'
  },

  productItem: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid #334155' }
};

// ==========================================
// 🛠 HELPERS & DATA
// ==========================================
const getDisplayLabel = (range, params, filterType) => {
  const date = new Date();
  if (range === '1D') return "Today";
  if (range === '1W') return "This Week";
  if (range === '1M') return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  if (range === '1Y') return date.getFullYear();
  if (range === 'ALL') return "All Time";
  if (range === 'Range') {
    if (filterType === 'range') return `${params.startYear} - ${params.endYear}`;
    if (filterType === 'year') return `${params.year}`;
    if (filterType === 'month') return `${params.month} ${params.year}`;
    if (filterType === 'week') return `Week ${params.week}, ${params.year}`;
  }
  return "";
};

const YEARS = ['2022', '2023', '2024', '2025', '2026'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// ==========================================
// 🧩 SUB-COMPONENTS
// ==========================================

// eslint-disable-next-line no-unused-vars
const MetricWidget = ({ title, value, data, color, icon: Icon, trend, timelineLabel }) => (
  <div style={styles.widgetCard}>
    <div style={styles.cornerBadge}>{timelineLabel}</div>
    <div style={{ marginBottom: '4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
          <div style={{ padding:'6px', background: `${color}15`, borderRadius:'8px', color: color }}><Icon size={16}/></div>
          <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '600' }}>{title}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <div style={{ fontSize: '22px', fontWeight: '800' }}>{value}</div>
        <div style={{ fontSize: '11px', fontWeight: '700', color: trend?.startsWith('+') ? '#10b981' : '#ef4444' }}>{trend}</div>
      </div>
    </div>
    <div style={{ flex: 1, minHeight: '120px', width: '100%', marginLeft: '-15px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="name" axisLine={false} tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }} dy={10} 
            interval="preserveStartEnd" minTickGap={10} 
          />
          <YAxis hide />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }} 
            itemStyle={{ color: '#fff' }} cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: '4 4' }} 
            formatter={(value) => [value.toLocaleString(), title]} 
          />
          <Area 
            type="monotone" dataKey="value" stroke={color} strokeWidth={2} 
            fill={`url(#gradient-${color})`} animationDuration={500} 
            activeDot={{ r: 4, strokeWidth: 0, fill: color }} 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const TimeControls = ({ timeRange, setTimeRange, filterType, setFilterType, filterParams, setFilterParams }) => (
  <div style={{ marginBottom: '24px' }}>
    <div style={styles.sectionTitle}>Time Period</div>
    <div style={styles.timeTabsContainer}>
      {['1D', '1W', '1M', '1Y', 'ALL', 'Range'].map((range) => (
        <button key={range} style={styles.timeTab(timeRange === range)} onClick={() => setTimeRange(range)}>
          {range}
        </button>
      ))}
    </div>
    {timeRange === 'Range' && (
      <div style={styles.filterPanel}>
        <div style={{ display: 'flex', overflowX: 'auto', marginBottom: '12px' }}>
            {['range', 'year', 'month', 'week'].map(type => (
              <button key={type} onClick={() => setFilterType(type)} style={styles.filterChip(filterType === type)}>{type}</button>
            ))}
        </div>
        <div>
          {filterType === 'range' && (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={styles.dropdown}>
                    <span>{filterParams.startYear}</span> <ChevronDown size={14} color="#94a3b8"/>
                    <select style={styles.selectOverlay} onChange={(e) => setFilterParams({...filterParams, startYear: e.target.value})}>{YEARS.map(y => <option key={y} value={y}>{y}</option>)}</select>
                  </div>
                </div>
                <div style={{ color: '#64748b' }}>-</div>
                <div style={{ flex: 1 }}>
                  <div style={styles.dropdown}>
                    <span>{filterParams.endYear}</span> <ChevronDown size={14} color="#94a3b8"/>
                    <select style={styles.selectOverlay} onChange={(e) => setFilterParams({...filterParams, endYear: e.target.value})}>{YEARS.map(y => <option key={y} value={y}>{y}</option>)}</select>
                  </div>
                </div>
            </div>
          )}
          {(filterType === 'year' || filterType === 'month') && (
              <div style={{ marginBottom: filterType === 'month' ? '10px' : 0 }}>
                <div style={styles.dropdown}>
                  <span>{filterParams.year}</span> <ChevronDown size={14} color="#94a3b8"/>
                  <select style={styles.selectOverlay} onChange={(e) => setFilterParams({...filterParams, year: e.target.value})}>{YEARS.map(y => <option key={y} value={y}>{y}</option>)}</select>
                </div>
              </div>
          )}
          {filterType === 'month' && (
              <div style={styles.dropdown}>
                <span>{filterParams.month}</span> <ChevronDown size={14} color="#94a3b8"/>
                <select style={styles.selectOverlay} onChange={(e) => setFilterParams({...filterParams, month: e.target.value})}>{MONTHS.map(m => <option key={m} value={m}>{m}</option>)}</select>
              </div>
          )}
          {filterType === 'week' && (
              <div>
                <div style={{ display:'flex', justifyContent:'space-between', color:'#94a3b8', fontSize:'11px', marginBottom:'4px' }}>
                    <span>Week {filterParams.week}</span><span>{filterParams.year}</span>
                </div>
                <input type="range" min="1" max="52" value={filterParams.week} onChange={(e) => setFilterParams({...filterParams, week: e.target.value})} style={{ width: '100%', accentColor: '#3b82f6', height: '6px', borderRadius: '5px', cursor: 'pointer' }} />
              </div>
          )}
        </div>
      </div>
    )}
  </div>
);

const ProductList = () => {
  const TOP_PRODUCTS = [
    { id: 1, name: 'V-Neck T-Shirt', sales: 124, revenue: '$2,480', trend: '+12%' },
    { id: 2, name: 'Slim Fit Jeans', sales: 98, revenue: '$4,900', trend: '+5%' },
  ];
  return (
    <div style={{ marginTop: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>Top Products</h3>
        <span style={{ fontSize: '12px', color: '#8b5cf6', fontWeight: '600' }}>View All</span>
      </div>
      <div style={{ background: '#1e293b', borderRadius: '24px', padding: '0 20px', border: '1px solid #334155' }}>
        {TOP_PRODUCTS.map((prod, idx) => (
          <div key={prod.id} style={{ ...styles.productItem, borderBottom: idx === TOP_PRODUCTS.length - 1 ? 'none' : '1px solid #334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShoppingBag size={18} color="#cbd5e1" />
              </div>
              <div><div style={{ fontSize: '14px', fontWeight: '600' }}>{prod.name}</div><div style={{ fontSize: '12px', color: '#94a3b8' }}>{prod.sales} Sold</div></div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>{prod.revenue}</div>
              <div style={{ fontSize: '11px', color: prod.trend.startsWith('+') ? '#10b981' : '#ef4444' }}>{prod.trend}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 🚀 MAIN COMPONENT
// ==========================================
const AnalyticsView = () => {
  // --- UI State ---
  const [timeRange, setTimeRange] = useState('1W'); 
  const [filterType, setFilterType] = useState('year'); 
  const [filterParams, setFilterParams] = useState({
    startYear: '2022', endYear: '2026',
    year: '2025', month: 'Mar', week: '12'
  });

  // --- Data State ---
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState({
    overview: { revenue: { total: 0, trend: "+0%" }, users: { total: 0, trend: "+0%" } },
    timeline: { revenue: [], users: [] }
  });

  // --- FETCH DATA (Using API File) ---
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const params = { range: timeRange, filterType, ...filterParams };

        // Call your separate API file functions
        const [overviewRes, timelineRes] = await Promise.all([
          fetchAnalyticsOverview(),
          fetchAnalyticsTimeline(params)
        ]);

        if (overviewRes.success && timelineRes.success) {
          setAnalyticsData({
            overview: overviewRes.data,
            timeline: timelineRes // assuming timelineRes structure is { revenue: [], users: [] } from API response
          });
        }
      } catch (err) {
        console.error("Failed to load analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [timeRange, filterType, filterParams]);

  const currentLabel = useMemo(() => getDisplayLabel(timeRange, filterParams, filterType), [timeRange, filterParams, filterType]);

  // --- RENDER ---
  // Show loading only if we have NO data to show yet
  if (loading && !analyticsData.timeline.revenue.length) {
    return <div style={{...styles.container, display:'flex', justifyContent:'center', alignItems:'center'}}>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Analytics</h1>
          <p style={styles.subtitle}>Overview & Trends</p>
        </div>
        <button style={styles.iconBtn}><MoreHorizontal size={20} /></button>
      </div>

      {/* Controls */}
      <TimeControls 
        timeRange={timeRange} setTimeRange={setTimeRange}
        filterType={filterType} setFilterType={setFilterType}
        filterParams={filterParams} setFilterParams={setFilterParams}
      />

      {/* Performance Charts (Side by Side) */}
      <div>
        <div style={styles.sectionTitle}>Performance</div>
        <div style={{ display: 'flex', gap: '16px' }}>
          
          {/* Revenue */}
          <div style={{ flex: 1 }}>
            <MetricWidget 
              title="Revenue" 
              value={`₹${(analyticsData.overview.revenue.total || 0).toLocaleString()}`} 
              trend={analyticsData.overview.revenue.trend}
              data={analyticsData.timeline.revenue} 
              color="#8b5cf6" 
              icon={DollarSign}
              timelineLabel={currentLabel} 
            />
          </div>

          {/* Users */}
          <div style={{ flex: 1 }}>
            <MetricWidget 
              title="Users" 
              value={(analyticsData.overview.users.total || 0).toLocaleString()} 
              trend={analyticsData.overview.users.trend}
              data={analyticsData.timeline.users} 
              color="#10b981" 
              icon={Users}
              timelineLabel={currentLabel} 
            />
          </div>
        </div>
      </div>

      {/* Product List */}
      <ProductList />

      <div style={{ height: '60px' }}></div>
    </div>
  );
};

export default AnalyticsView;