// src/layouts/Sidebar.jsx
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  ShoppingBag, 
  FileText, 
  Settings, 
  Shield, 
  LogOut, 
  X, 
  Layers,
  Package,        // <--- 1. Import Package Icon
  ShoppingCart    // <--- 2. Import ShoppingCart Icon
} from 'lucide-react';
import kerrymartLogo from '../assets/kerrymart.png';
// eslint-disable-next-line no-unused-vars
const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick} 
    className={`nav-item ${active ? 'active' : ''}`}
  >
    <Icon size={20} />
    {label}
  </button>
);

const SidebarContent = ({ activeTab, setActiveTab, closeMobileMenu }) => {
  const handleNav = (tab) => {
    setActiveTab(tab);
    if(closeMobileMenu) closeMobileMenu();
  };

  return (
    <>
      <div className="sidebar-header">
          <img 
            src={kerrymartLogo} 
            alt="Kerrymart Logo" 
            style={{ 
              height: '32px',  // Adjust height to fit your sidebar
              width: 'auto',   // Keeps the aspect ratio correct
              marginRight: '8px' // Adds a little space between logo and text
            }} 
          />
          <span>KERRYMART</span>
      </div>

      <div className="sidebar-nav">
          <nav>
              <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => handleNav('dashboard')} />
              <SidebarItem icon={BarChart3} label="Analytics" active={activeTab === 'analytics'} onClick={() => handleNav('analytics')} />
              
              {/* --- 3. ADD THESE TWO BUTTONS --- */}
              <SidebarItem icon={Package} label="Products" active={activeTab === 'products'} onClick={() => handleNav('products')} />
              <SidebarItem icon={ShoppingCart} label="Buy Product" active={activeTab === 'shop'} onClick={() => handleNav('shop')} />
              {/* ------------------------------- */}

              <SidebarItem icon={Users} label="Customers" active={activeTab === 'customers'} onClick={() => handleNav('customers')} />
              <SidebarItem icon={ShoppingBag} label="Orders" active={activeTab === 'orders'} onClick={() => handleNav('orders')} />
              <SidebarItem icon={FileText} label="Invoices" active={activeTab === 'invoices'} onClick={() => handleNav('invoices')} />
          </nav>

          <div className="nav-section-title">Settings</div>
          <nav>
              <SidebarItem icon={Settings} label="General" active={activeTab === 'settings'} onClick={() => handleNav('settings')} />
              <SidebarItem icon={Shield} label="Security" active={activeTab === 'security'} onClick={() => handleNav('security')} />
          </nav>
      </div>

      <div className="sidebar-footer">
          <div className="user-profile">
              <div className="avatar">AM</div>
              <div className="user-info">
                  <p className="user-name">Alex Morgan</p>
                  <p className="user-email">alex@example.com</p>
              </div>
              <button className="icon-btn" style={{ marginLeft: 'auto' }}>
                <LogOut size={18} />
              </button>
          </div>
      </div>
    </>
  );
};

export const Sidebar = ({ activeTab, setActiveTab, mobileMenuOpen, setMobileMenuOpen }) => (
  <>
    {/* Desktop Sidebar */}
    <aside className="sidebar">
      <SidebarContent activeTab={activeTab} setActiveTab={setActiveTab} />
    </aside>

    {/* Mobile Sidebar */}
    {mobileMenuOpen && (
      <>
        <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)}></div>
        <div className="mobile-sidebar-container">
          <div className="sidebar" style={{ display: 'flex' }}>
             <button className="close-btn" onClick={() => setMobileMenuOpen(false)}>
               <X size={24} />
             </button>
             <SidebarContent activeTab={activeTab} setActiveTab={setActiveTab} closeMobileMenu={() => setMobileMenuOpen(false)} />
          </div>
        </div>
      </>
    )}
  </>
);