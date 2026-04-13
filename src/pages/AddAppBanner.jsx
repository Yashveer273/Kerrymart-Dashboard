import React, { useState, useEffect } from "react";
import { firestore } from "../firebaseconfig";
import { doc, getDoc, updateDoc, setDoc } from "firebase/firestore";
import { 
  Image as ImageIcon, 
  Trash2, 
  Save, 
  Layout, 
  Clock, 
  Percent, 
  MousePointerClick,
  CheckCircle,
  Plus,
  ExternalLink,
  UploadCloud,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import "./AddAppBanner.css";

export default function AddAppBanner() {
  // --- FORM STATES ---
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [discount, setDiscount] = useState("");
  const [image, setImage] = useState("");
  const [duration, setDuration] = useState("");
  const [type, setType] = useState("banner_m_style_1");
  const [press, setPress] = useState(true);
  
  // --- UI & UPLOAD STATES ---
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [useUploadMode, setUseUploadMode] = useState(false);
  const [banners, setBanners] = useState([]);

  // --- CLOUD CONFIG ---
  const CLOUD_NAME = "dwepuuspo"; 
  const UPLOAD_PRESET = "urbanAura"; 

  const ref = doc(firestore, "appAssets", "app-image-banner");

  const fetchBanners = async () => {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data().data || [];
      setBanners(data);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  // --- DEVICE UPLOAD LOGIC ---
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        setImage(data.secure_url);
        alert("Image Uploaded Successfully! ✅");
      }
    } catch (err) {
      console.error("Upload failed", err);
      alert("Upload failed. Check Cloudinary settings.");
    } finally {
      setUploadLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!image || !title) return alert("Please add at least a title and image URL");
    try {
      setLoading(true);
      const snap = await getDoc(ref);
      let existingData = snap.exists() ? (snap.data().data || []) : [];

      const newBanner = {
        title,
        subtitle,
        discount: Number(discount),
        image,
        duration: duration ? Number(duration) : null,
        press,
        type,
        createdAt: new Date().toISOString()
      };

      const updatedData = [...existingData, newBanner];
      if (snap.exists()) {
        await updateDoc(ref, { data: updatedData });
      } else {
        await setDoc(ref, { data: [newBanner] });
      }

      setTitle(""); setSubtitle(""); setDiscount(""); setImage(""); setDuration("");
      fetchBanners();
      alert("Asset Published! 🚀");
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const deleteBanner = async (index) => {
    if (window.confirm("Remove this banner from the mobile app?")) {
      const updated = banners.filter((_, i) => i !== index);
      await updateDoc(ref, { data: updated });
      setBanners(updated);
    }
  };

  return (
    <div className="banner-page-container">
      <div className="max-w-7xl mx-auto">
        
        {/* PAGE HEADER */}
        <div className="banner-header-wrapper">
          <div className="header-title-border">
            <h1 className="header-main-title">App Banner Registry</h1>
            <p className="header-sub-title">Global Mobile Asset Management</p>
          </div>
          <div className="slots-counter-card">
            <div className="slots-icon-box">
              <Layout size={20} />
            </div>
            <div className="pr-4">
              <p className="slots-label">Active Slots</p>
              <p className="slots-value">{banners.length} / 10</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* CONFIGURATION FORM */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="config-form-card"
          >
            <div className="form-header-group">
              <div className="plus-icon-box">
                <Plus size={20} strokeWidth={3} />
              </div>
              <h2 className="form-title">Initialize New Asset</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="input-group">
                <label className="input-label">Main Heading</label>
                <input
                  placeholder="Enter Title..."
                  className="registry-input font-bold"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Sub-Heading</label>
                <input
                  placeholder="Secondary text..."
                  className="registry-input"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label className="input-label flex items-center gap-2">
                  <Percent size={14} className="text-amber-400" /> Discount Tag
                </label>
                <input
                  type="number"
                  placeholder="Value in %"
                  className="registry-input font-mono"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label className="input-label flex items-center gap-2">
                  <Clock size={14} className="text-indigo-400" /> Live Duration
                </label>
                <input
                  type="number"
                  placeholder="Hours (Optional)"
                  className="registry-input font-mono"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
            </div>

            {/* MEDIA SOURCE SECTION */}
            <div className="mt-8 input-group">
              <div className="flex justify-between items-center mb-2">
                <label className="input-label">Media Source</label>
                <button 
                  type="button"
                  onClick={() => setUseUploadMode(!useUploadMode)}
                  className="source-toggle-btn"
                >
                  {useUploadMode ? "Switch to URL" : "Upload from Device"}
                </button>
              </div>

              <div className="relative">
                {useUploadMode ? (
                  <div className={`registry-input upload-box-dashed ${uploadLoading ? 'loading' : ''}`}>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={uploadLoading}
                      className="file-hidden-input"
                    />
                    <div className="flex items-center gap-3 text-slate-400">
                       {uploadLoading ? <Loader2 size={18} className="animate-spin text-indigo-500" /> : <UploadCloud size={18} />}
                       <span className="text-xs font-bold uppercase tracking-tighter">
                         {uploadLoading ? "Uploading..." : image ? "Image Ready" : "Select Image File"}
                       </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <input
                      placeholder="https://res.cloudinary.com/..."
                      className="registry-input font-mono text-xs text-indigo-300 pr-12"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                    />
                    <ExternalLink size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600" />
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="input-group">
                <label className="input-label">Render Style</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="registry-input custom-select font-bold"
                >
                  <option value="banner_m_style_1">Style 1 • Classic</option>
                  <option value="banner_m_style_2">Style 2 • Bold Text</option>
                  <option value="banner_m_style_3">Style 3 • Minimalist</option>
                  <option value="banner_with_counter">Style 4 • Flash Sale</option>
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Interaction Mode</label>
                <button
                  onClick={() => setPress(!press)}
                  className={`interaction-toggle-btn ${press ? "active" : "static"}`}
                >
                  <MousePointerClick size={16} />
                  {press ? "REDIRECT ENABLED" : "STATIC DISPLAY"}
                </button>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="publish-submit-btn"
            >
              {loading ? "COMMITTING..." : <><Save size={22} /> PUBLISH TO REGISTRY</>}
            </button>
          </motion.div>

          {/* PREVIEW SIDEBAR */}
          <div className="preview-sidebar-container">
            <div className="preview-card-sticky">
              <div className="preview-header">
                <div className="flex items-center gap-2">
                  <div className="status-ping"></div>
                  <h3 className="preview-label">Real-time Render</h3>
                </div>
                <span className="version-tag">v4.0_Stable</span>
              </div>
              
              <div className="preview-image-box">
                {image ? (
                  <img src={image} alt="preview" className="preview-img-active" />
                ) : (
                  <div className="preview-placeholder">
                    <div className="placeholder-icon-circle">
                      <ImageIcon size={32} />
                    </div>
                    <span className="placeholder-text">Waiting for Media</span>
                  </div>
                )}
                <div className="preview-style-badge">
                  {type.split('_').pop()}
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <h4 className="preview-title-text">{title || "Dynamic Title"}</h4>
                <p className="preview-sub-text">{subtitle || "Subtitle preview text..."}</p>
                
                <div className="preview-promo-info">
                   <div className="promo-icon-box">
                      <Percent size={20} className="text-amber-400" />
                   </div>
                   <div>
                      <p className="promo-label">Active Discount</p>
                      <p className="promo-value">{discount || "0"}% Reduction</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* REGISTRY TABLE */}
        <div className="registry-table-container shadow-2xl">
          <div className="table-header-box">
            <div className="flex items-center gap-4">
              <div className="table-status-icon">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="table-title">Active Mobile Registry</h3>
                <p className="table-subtitle">Serving {banners.length} campaigns</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="registry-table">
              <thead className="table-sticky-thead">
                <tr>
                  <th>Visual</th>
                  <th>Identification</th>
                  <th>Campaign Details</th>
                  <th>Uptime</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {banners.length > 0 ? (
                  banners.map((banner, index) => (
                    <tr key={index} className="registry-row group">
                      <td className="p-8">
                        <div className="table-img-box">
                           <img src={banner.image} className="w-full h-full object-cover" alt="" />
                        </div>
                      </td>
                      <td className="p-8">
                        <p className="row-title">{banner.title}</p>
                        <span className="row-type-badge">{banner.type.split('_').pop()}</span>
                      </td>
                      <td className="p-8">
                        <div className="row-promo-box">
                          <Percent size={14} />
                          <span>{banner.discount}% OFF</span>
                        </div>
                      </td>
                      <td className="p-8">
                        <div className="row-uptime-box">
                          <Clock size={14} />
                          {banner.duration ? `${banner.duration}h` : "PERMANENT"}
                        </div>
                      </td>
                      <td className="p-8">
                        <span className={`status-pill ${banner.press ? "interactive" : "static"}`}>
                          {banner.press ? "• INTERACTIVE" : "• READ ONLY"}
                        </span>
                      </td>
                      <td className="p-8 text-right">
                        <button onClick={() => deleteBanner(index)} className="row-delete-btn">
                          <Trash2 size={20} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty-table-row">Registry is currently empty.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}