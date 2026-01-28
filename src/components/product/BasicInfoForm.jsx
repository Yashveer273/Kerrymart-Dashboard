// src/components/product/BasicInfoForm.jsx
import React from "react";
import { Package } from "lucide-react";

// --- Constants ---
const VENDOR_LIST = [
  { id: "", name: "Select Vendor" },
  { id: "VEN-2023-A789", name: "Global Distributors Inc." },
  { id: "VEN-2024-B101", name: "Tech Solutions LLC" },
  { id: "VEN-2024-C202", name: "Cosmetic Kings India" },
  { id: "VEN-2025-D303", name: "Fashion Forward Co." },
];
const TARGET_AUDIENCE_OPTIONS = [
  { value: "All", label: "All" },
  { value: "Men", label: "Men" },
  { value: "Women", label: "Women" },
  { value: "Girls", label: "Girls" },
  { value: "Kids", label: "Kids" },
];
const CATEGORY_LIST = [
  "Select Category",
  "Electronics",
  "Mobile Phones & Accessories",
  "Clothing & Apparel",
  "Beauty, Health & Personal Care (Cosmetics)",
  "Home & Kitchen",
  "Books & Media",
];
const VALID_STATUSES = ["Draft", "Pending Review", "Published", "Archived"];

const BasicInfoForm = ({ formData, onChange }) => {
  const handleBadgeChange = (e) => {
    onChange({
      target: {
        name: "badges",
        value: [e.target.value],
      },
    });
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <Package size={20} /> Basic Information
        </h3>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Product Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={onChange}
            className="form-input"
            placeholder="E.g., V-Neck T-Shirt"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Brand</label>
          <input
            type="text"
            name="brand"
            value={formData.brand || ""}
            onChange={onChange}
            className="form-input"
            placeholder="E.g., TrendCo"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Highlight Heading</label>
          <input
            type="text"
            name="highlightHeading"
            value={formData.highlightHeading || ""}
            onChange={onChange}
            className="form-input"
            placeholder="E.g., Key Features"
          />
        </div>

        {/* ✅ NEW: Warranty & Return Policy (Moved Here) */}
        <div className="form-group">
          <label className="form-label">Warranty (Years)</label>
          <input
            type="number"
            name="warrantyYears"
            value={formData.warrantyYears || ""}
            onChange={onChange}
            className="form-input"
            placeholder="e.g. 1"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Return Policy (Days)</label>
          <input
            type="number"
            name="returnPolicyDays"
            value={formData.returnPolicyDays || ""}
            onChange={onChange}
            className="form-input"
            placeholder="e.g. 7"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category *</label>
          <select
            name="category"
            value={formData.category || ""}
            onChange={onChange}
            className="form-input"
            required
          >
            {CATEGORY_LIST.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Sub-Category</label>
          <input
            type="text"
            name="subCategory"
            value={formData.subCategory || ""}
            onChange={onChange}
            className="form-input"
            placeholder="E.g., T-Shirts"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Vendor *</label>
          <select
            name="vendorId"
            value={formData.vendorId || ""}
            onChange={onChange}
            className="form-input"
            required
          >
            {VENDOR_LIST.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Publish Status</label>
          <select
            name="publishStatus"
            value={formData.publishStatus || "Draft"}
            onChange={onChange}
            className="form-input"
          >
            {VALID_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Product Badge</label>
          <select
            name="badges"
            value={formData.badges?.[0] || "POPULAR_PRODUCTS"}
            onChange={handleBadgeChange}
            className="form-input"
          >
            <option value="POPULAR_PRODUCTS">Popular Products</option>
            <option value="BEST_SELLERS">Best Sellers</option>
            <option value="MOST_POPULAR_PRODUCTS">Most Popular Products</option>
            <option value="FLASH_SALE">Flash Sale</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Target Audience</label>
          <select
            name="targetAudience"
            value={formData.targetAudience || "All"}
            onChange={onChange}
            className="form-input"
          >
            {TARGET_AUDIENCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoForm;