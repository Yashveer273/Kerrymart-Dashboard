import React from "react";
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
  
  Package,       
  ShoppingCart,    
  ConeIcon,
  CornerUpLeft,
  RotateCcw,
  Layout,
  BellDotIcon,
  TicketIcon
} from 'lucide-react';
import kerrymartLogo from '../assets/kerrymart.png';
import { useNavigate, useLocation } from "react-router-dom";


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


const SidebarContent = ({ closeMobileMenu }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Analytics", path: "/analytics", icon: BarChart3 },
    { label: "Products", path: "/products", icon: Package },
    { label: "Sale Analytics", path: "/shop", icon: ShoppingCart },
    { label: "Customers", path: "/customers", icon: Users },
    { label: "Banner", path: "/banner", icon: Layout},
    { label: "Slide", path: "/slide", icon: LayoutDashboard },
    { label: "Notifcations", path: "/notifications", icon: BellDotIcon },
    { label: "Claim", path: "/claim", icon: ConeIcon },
    { label: "Returns", path: "/returns", icon: RotateCcw },
    { label: "Orders", path: "/orders", icon: ShoppingBag },
    { label: "Invoices", path: "/invoices", icon: FileText },
    { label: "Ticket", path: "/ticket", icon: TicketIcon },
  ];

  const settingsItems = [
    { label: "General", path: "/settings", icon: Settings },
    { label: "Security", path: "/security", icon: Shield },
  ];

  const handleNav = (path) => {
    navigate(path);
    if (closeMobileMenu) closeMobileMenu();
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <img
          src={kerrymartLogo}
          alt="Kerrymart Logo"
          style={{ height: 32, width: "auto", marginRight: 8 }}
        />
        <span>KERRYMART</span>
      </div>

      {/* Main Navigation */}
      <div className="sidebar-nav">
        <nav>
          {menuItems.map((item) => (
            <SidebarItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={isActive(item.path)}
              onClick={() => handleNav(item.path)}
            />
          ))}
        </nav>

        <div className="nav-section-title">Settings</div>
        <nav>
          {settingsItems.map((item) => (
            <SidebarItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={isActive(item.path)}
              onClick={() => handleNav(item.path)}
            />
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">AM</div>
          <div className="user-info">
            <p className="user-name">Alex Morgan</p>
            <p className="user-email">alex@example.com</p>
          </div>
          <button className="icon-btn" style={{ marginLeft: "auto" }}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </>
  );
};

export const Sidebar = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Products", path: "/products" },
    { name: "Shop", path: "/shop" },
    { name: "Customers", path: "/customers" },
    { name: "Banner", path: "/banner" },
    { name: "Slide", path: "/slide" },
    { name: "Orders", path: "/orders" },
    { name: "Invoices", path: "/invoices" },
    { name: "Ticket", path: "/ticket" },
    { name: "Settings", path: "/settings" },
    { name: "Security", path: "/security" },
    
  ];

  const isActive = (path) => location.pathname.startsWith(path);

  const handleNavigate = (path) => {
    navigate(path);
    setMobileMenuOpen(false); // close mobile menu
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sidebar">
        <SidebarContent
          menuItems={menuItems}
          isActive={isActive}
          handleNavigate={handleNavigate}
        />
      </aside>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-overlay"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <div className="mobile-sidebar-container">
            <div className="sidebar" style={{ display: "flex" }}>
              <button
                className="close-btn"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={24} />
              </button>
              <SidebarContent
                menuItems={menuItems}
                isActive={isActive}
                handleNavigate={handleNavigate}
              />
            </div>
          </div>
        </>
      )}
    </>
  );
};
