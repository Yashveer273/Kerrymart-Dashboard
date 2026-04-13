import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import "./App.css";
import DashboardLayout from "./layouts/DashboardLayout";
import ProductsView from "./pages/ProductsView";
import ShopView from "./pages/ShopView";
import CreateProduct from "./pages/CreateProduct";
import ProductPreview from "./pages/ProductPreview";
import CustomersView from "./pages/CustomersView";
import AnalyticsView from "./pages/AnalyticsView";
import OrdersView from "./pages/OrdersView";
import OrderPreview from "./pages/OrderPreview";
import ClaimView from "./pages/ClaimView";
import ReturnView from "./pages/ReturnView";
import BannerManagement from "./pages/BannerManagement";
import NotificationDashboard from "./pages/Notificationcontroller";
import AddAppBanner from "./pages/AddAppBanner";
import TicketSystem from "./pages/TicketSystem";
/* Placeholder Component */
const Placeholder = ({ title }) => (
  <div
    className="card"
    style={{ padding: "2rem", textAlign: "center", color: "#94a3b8" }}
  >
    <h2>{title}</h2>
    <p>Component is ready for standard CSS implementation.</p>
  </div>
);


const DashboardLayoutWrapper = () => {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayoutWrapper />}>
        <Route index element={<AnalyticsView />} />
        <Route path="analytics" element={<AnalyticsView />} />
        <Route path="products" element={<ProductsView />} />
        <Route path="products/create" element={<CreateProduct />} />
        <Route path="products/edit/:id" element={<CreateProduct />} />
        <Route path="products/preview/:id" element={<ProductPreview />} />
        <Route path="shop" element={<ShopView />} />
        <Route path="customers" element={<CustomersView />} />
        <Route path="claim" element={<ClaimView />} />
        <Route path="returns" element={<ReturnView />} />
        <Route path="orders" element={<OrdersView />} />
        <Route path="order/preview/:id" element={<OrderPreview />} />
        <Route path="invoices" element={<Placeholder title="Invoices" />} />
        <Route path="settings" element={<Placeholder title="Settings" />} />
        <Route path="security" element={<Placeholder title="Security" />} />
        <Route path="banner" element={<BannerManagement />} />
        <Route path="notifications" element={<NotificationDashboard />} />
        <Route path="slide" element={<AddAppBanner/>} />
        <Route path="ticket" element={<TicketSystem />} />
      </Route>
    </Routes>
  );
}
