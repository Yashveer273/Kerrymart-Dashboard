import React, { useEffect, useState } from "react";
import { BannerManagementAPI } from "../Api";
import { Upload, Link, Trash2, Layout, Image as ImageIcon, CheckCircle } from "lucide-react";
import axios from "axios";

const BannerManagement = () => {
  const [banners, setBanners] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [directUrl, setDirectUrl] = useState("");
  const [bannerType, setBannerType] = useState("banner1");
  const [uploadMode, setUploadMode] = useState("file");
  const [loading, setLoading] = useState(false);

  const CLOUD_NAME = "dwepuuspo";
  const UPLOAD_PRESET = "urbanAura";

  const loadBanners = async () => {
    const res = await BannerManagementAPI("get");
    if (res.success) { setBanners(res.data) };
  };

  useEffect(() => {
    loadBanners();
  }, []);

  // Handle File Preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const uploadToCloudinary = async () => {
    const formData = new FormData();
    formData.append("file", imageFile);
    formData.append("upload_preset", UPLOAD_PRESET);
    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      formData
    );
    return res.data.secure_url;
  };

  const handleAddBanner = async () => {
    const existingBanner = banners.find(b => b.bannerType === bannerType);
    if (existingBanner) {
      alert(`A banner is already assigned to ${bannerType}. Delete it first.`);
      return;
    }

    let finalImageUrl = "";
    if (uploadMode === "file") {
      if (!imageFile) return alert("Select a file");
      setLoading(true);
      try {
        finalImageUrl = await uploadToCloudinary();
      } catch (err) {
        alert("Upload failed");
        setLoading(false);
        return;
      }
    } else {
      if (!directUrl) return alert("Enter a URL");
      finalImageUrl = directUrl;
    }

    const res = await BannerManagementAPI("add", {
      imageLink: finalImageUrl,
      bannerType,
    });

    if (res.success) {
      setImageFile(null);
      setPreviewUrl(null);
      setDirectUrl("");
      setLoading(false);
      loadBanners();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this banner?")) {
      await BannerManagementAPI("delete", { id });
      loadBanners();
    }
  };

  return (
    <div style={{ padding: "30px", minHeight: "100vh", backgroundColor: "#0f172a", color: "#f1f5f9", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        
        {/* HEADER */}
        <div style={{ marginBottom: "40px", borderLeft: "4px solid #4f46e5", paddingLeft: "20px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>Banner Control Center</h1>
          <p style={{ color: "#94a3b8", fontSize: "14px", marginTop: "5px" }}>Manage your storefront hero sliders and promotional real-estate.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: "30px", alignItems: "start" }}>
          
          {/* UPLOAD FORM PANEL */}
          <div style={{ backgroundColor: "#1e293b", padding: "25px", borderRadius: "16px", border: "1px solid #334155", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <Layout size={20} color="#fbbf24" /> Create New Asset
            </h3>

            {/* TOGGLE */}
            <div style={{ display: "flex", background: "#0f172a", padding: "4px", borderRadius: "10px", marginBottom: "20px" }}>
              <button onClick={() => setUploadMode("file")} style={{ flex: 1, padding: "10px", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "700", fontSize: "11px", transition: "0.3s", backgroundColor: uploadMode === "file" ? "#334155" : "transparent", color: uploadMode === "file" ? "#fbbf24" : "#64748b" }}>FILE UPLOAD</button>
              <button onClick={() => setUploadMode("url")} style={{ flex: 1, padding: "10px", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "700", fontSize: "11px", transition: "0.3s", backgroundColor: uploadMode === "url" ? "#334155" : "transparent", color: uploadMode === "url" ? "#fbbf24" : "#64748b" }}>URL LINK</button>
            </div>

            {/* INPUTS */}
            <div style={{ marginBottom: "20px" }}>
              {uploadMode === "file" ? (
                <div style={{ position: "relative", border: "2px dashed #334155", borderRadius: "12px", padding: "30px", textAlign: "center", backgroundColor: "#0f172a", cursor: "pointer" }}>
                  {previewUrl ? (
                    <img src={previewUrl} style={{ width: "100%", borderRadius: "8px", maxHeight: "150px", objectFit: "cover" }} alt="preview" />
                  ) : (
                    <div style={{ color: "#64748b" }}>
                      <Upload size={30} style={{ marginBottom: "10px" }} />
                      <p style={{ margin: 0, fontSize: "12px" }}>Click to select banner image</p>
                    </div>
                  )}
                  <input type="file" onChange={handleFileChange} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }} />
                </div>
              ) : (
                <input placeholder="Paste image URL here..." value={directUrl} onChange={(e) => setDirectUrl(e.target.value)} style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #334155", backgroundColor: "#0f172a", color: "white", outline: "none", boxSizing: "border-box" }} />
              )}
            </div>

            <div style={{ marginBottom: "25px" }}>
              <label style={{ fontSize: "11px", fontWeight: "800", color: "#94a3b8", display: "block", marginBottom: "8px", letterSpacing: "1px" }}>SELECT SLOT</label>
              <select value={bannerType} onChange={(e) => setBannerType(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #334155", backgroundColor: "#0f172a", color: "white", fontSize: "14px", outline: "none" }}>
                <option value="banner1">Banner 1 (Main Slider)</option>
                <option value="banner2">Banner 2 (Secondary)</option>
              </select>
            </div>

            <button onClick={handleAddBanner} disabled={loading} style={{ width: "100%", padding: "15px", borderRadius: "12px", border: "none", backgroundColor: loading ? "#334155" : "#4f46e5", color: "#fff", fontWeight: "800", fontSize: "14px", cursor: "pointer", transition: "0.2s", display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
              {loading ? "Processing Asset..." : "PUBLISH TO STOREFRONT"}
            </button>
          </div>

          {/* ASSET DISPLAY GRID */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "25px" }}>
            {banners.length > 0 ? (
              banners.map((banner) => (
                <div key={banner._id} style={{ backgroundColor: "#1e293b", borderRadius: "16px", border: "1px solid #334155", overflow: "hidden", display: "flex" }}>
                  <div style={{ width: "400px", height: "200px", position: "relative" }}>
                    <img src={banner.imageLink} alt="banner" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", top: "15px", left: "15px", backgroundColor: "#fbbf24", color: "#0f172a", padding: "4px 10px", borderRadius: "6px", fontSize: "10px", fontWeight: "900" }}>
                      {banner.bannerType.toUpperCase()}
                    </div>
                  </div>
                  <div style={{ padding: "25px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "5px" }}>
                        <CheckCircle size={16} color="#10b981" />
                        <h4 style={{ margin: 0, fontSize: "18px" }}>Currently Active</h4>
                      </div>
                      <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>Asset deployed on: {new Date(banner.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <button onClick={() => handleDelete(banner._id)} style={{ padding: "10px 20px", borderRadius: "8px", border: "none", backgroundColor: "rgba(244, 63, 94, 0.1)", color: "#f43f5e", fontWeight: "700", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", transition: "0.3s" }}>
                        <Trash2 size={14} /> REMOVE
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: "center", padding: "80px", backgroundColor: "#1e293b", borderRadius: "16px", border: "2px dashed #334155" }}>
                <ImageIcon size={48} color="#334155" style={{ marginBottom: "15px" }} />
                <p style={{ color: "#94a3b8", fontWeight: "600" }}>No active assets found in Slot 1 or Slot 2.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default BannerManagement;