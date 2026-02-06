// src/layouts/DashboardLayout.jsx
import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Search, Bell } from 'lucide-react';

// 1. FIX: Removed "{ setMobileMenuOpen }" from arguments since it's not used here anymore


const DashboardLayout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="app-container">
      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <div className="main-content">
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
};
export default DashboardLayout;