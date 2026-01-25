// src/App.jsx
import React, { useState } from 'react';
import './App.css'; 
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import ProductsView from './pages/ProductsView';
import ShopView from './pages/ShopView';
import CreateProduct from './pages/CreateProduct'; // <-- 1. Import the new page
import ProductPreview from './pages/ProductPreview';

// Simple placeholders
const Placeholder = ({ title }) => (
  <div className="card" style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
    <h2>{title}</h2>
    <p>Component is ready for standard CSS implementation.</p>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <DashboardHome />;
      case 'analytics': return <Placeholder title="Analytics" />;
      
      // 2. Pass setActiveTab to ProductsView so it can navigate
      case 'products': 
        return <ProductsView setActiveTab={setActiveTab} />;
      
      // 3. Add the new Route Case
      case 'create-product': 
        return <CreateProduct />;
        
      case 'shop': return <ShopView />;
      case 'customers': return <Placeholder title="Customers" />;
      case 'orders': return <Placeholder title="Orders" />;
      case 'invoices': return <Placeholder title="Invoices" />;
      case 'settings': return <Placeholder title="General Settings" />;
      case 'security': return <Placeholder title="Security Settings" />;
      case 'Product Preview': return <ProductPreview  />;
      default: return <Placeholder title="Coming Soon" />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </DashboardLayout>
  );
};

export default App;