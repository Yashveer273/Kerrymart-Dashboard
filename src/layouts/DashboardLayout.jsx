// src/layouts/DashboardLayout.jsx
import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Search, Bell } from 'lucide-react';

// 1. FIX: Removed "{ setMobileMenuOpen }" from arguments since it's not used here anymore
const Header = () => (
  <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        
        <div className="search-container">
            <Search className="search-icon" size={16} />
            <input type="text" placeholder="Search..." className="search-input" />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="icon-btn" style={{ position: 'relative' }}>
              <Bell size={20} />
              <span style={{ position: 'absolute', top: 4, right: 6, width: 8, height: 8, background: 'var(--danger)', borderRadius: '50%' }}></span>
          </button>
          <div className="avatar" style={{ background: 'linear-gradient(to right, var(--primary), var(--orange))', border: 'none' }}></div>
      </div>
  </header>
);

const DashboardLayout = ({ children, activeTab, setActiveTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <div className="main-content">
        {/* 2. FIX: Removed "setMobileMenuOpen={setMobileMenuOpen}" prop passing */}
        <Header />
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
};
export default DashboardLayout;