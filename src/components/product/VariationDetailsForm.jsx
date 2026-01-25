
import React, { useState, useEffect, useRef } from 'react';
import { Trash2, UploadCloud, DollarSign, FileText, Image as ImageIcon, List, Loader2, HardDrive, Star,X } from 'lucide-react'; // ✅ Added Star Icon
import { uploadImageFile, deleteImageApi } from '../../Api'; 

const VariationDetailsForm = ({ 
  variation, 
  currentHex, 
  onChange, 
  isPrimary, 
  onSetPrimary,
  onAddSpec, onRemoveSpec,
  onSaveImage, onEditImage, onRemoveImage, editingImageIndex, onCancelEditImage
}) => {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  
  const isJustUploaded = useRef(false);

  useEffect(() => {
    if (isJustUploaded.current) return; 
    setPreviewUrl(variation?.tempImageUrl || '');
  }, [variation?.tempImageUrl, currentHex]);

  const price = variation?.price || {};

  if (!variation) return <div className="card text-center py-10 text-muted">Select a color above to configure details.</div>;

  // --- 📤 FILE UPLOAD LOGIC ---
  const handleFileUpload = async (e) => {
    e.preventDefault();
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    isJustUploaded.current = true; 

    try {
      const response = await uploadImageFile(file); 
      
      if (response.success) {
        setPreviewUrl(response.url);
        onChange({ target: { name: 'tempPublicId', value: response.publicId, type: 'text' } });
        setTimeout(() => {
            onChange({ target: { name: 'tempImageUrl', value: response.url, type: 'text' } });
            setTimeout(() => {
                setUploading(false);
                isJustUploaded.current = false; 
            }, 500);
        }, 100);
      }
    } catch (error) {
      alert("Upload failed.");
      console.error(error);
      setUploading(false);
      isJustUploaded.current = false;
    } finally {
      e.target.value = null; 
    }
  };

  // --- 🌟 NEW: SET IMAGE AS PRIMARY ---
  const handleSetImageAsPrimary = (e, index) => {
    e.stopPropagation(); // Stop clicking the image from triggering "Edit"
    
    // Create new array where only the clicked index is primary
    const updatedImages = variation.images.map((img, i) => ({
        ...img,
        isPrimary: i === index
    }));

    // Send the WHOLE updated image list to the parent
    onChange({ target: { name: 'images', value: updatedImages } });
  };

  // Handle manual typing
  const handleUrlInput = (e) => {
      setPreviewUrl(e.target.value);
      onChange(e);
  };

  // --- 🗑 DELETE LOGIC ---
  const handleDeleteClick = async (idx) => {
    const imgToDelete = variation.images[idx];
    if (imgToDelete.publicId) {
        if (window.confirm("Delete this image from cloud storage?")) {
            try {
                await deleteImageApi(imgToDelete.publicId);
                onRemoveImage(idx); 
            } catch (error) {
                alert("Failed to delete.");
                console.log(error);
                
            }
        }
    } else {
        onRemoveImage(idx);
    }
  };

  return (
    <div className="card relative" style={{ borderTop: `4px solid ${currentHex}` }}>
      
      {/* --- HEADER (Restored "Old Position") --- */}
      {/* Header */}
      {/* ✅ 'justify-between' pushes the title to the left and the button to the right */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-700">
        
        {/* Left Side: Color Circle & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '24px', height: '24px', backgroundColor: currentHex, borderRadius: '50%', border: '2px solid white' }}></div>
          <h3 className="card-title" style={{ margin: 0 }}>Details for {currentHex}</h3>
        </div>
        
        {/* Right Side: Make Primary Button */}
        {!isPrimary ? (
          <button 
            type="button" 
            onClick={() => onSetPrimary(currentHex)} 
            className="btn2 btn-secondary text-xs px-3 py-1 h-8" 
            disabled={uploading}
          >
            Make Primary Color
          </button>
        ) : (
          <span className="text-yellow text-xs font-bold border border-yellow-500/50 px-3 py-1 rounded-full h-8 flex items-center">
            Primary Variant
          </span>
        )}
      </div>
      {/* --- Price & Stock --- */}
      <div className="card-header" style={{ marginTop: '1rem', border: 'none', paddingBottom: '0.5rem' }}>
        <h4 className="card-title" style={{ fontSize: '1rem' }}><DollarSign size={18} /> Price & Stock</h4>
      </div>
      <div className="form-grid mb-6">
        <div className="form-group">
          <label className="form-label">MRP ({price.currency})</label>
          <input type="text" name="mrp" value={price.mrp} onChange={onChange} className="form-input text-blue-700 font-semibold" placeholder="0.00" disabled={uploading} />
        </div>
        <div className="form-group">
          <label className="form-label">Discount (%)</label>
          <input type="text" name="discountPercent" value={price.discountPercent} onChange={onChange} className="form-input text-blue-700 font-semibold" placeholder="0" disabled={uploading} />
        </div>
        <div className="form-group">
          <label className="form-label">Final Price</label>
          <div className="price-display-box">{price.currency} {(Number(price.sellingPrice) || 0).toFixed(2)}</div>
        </div>
        <div className="form-group">
          <label className="form-label">Stock</label>
          <input type="number" name="stock" value={variation.stock} onChange={onChange} className="form-input text-blue-700 font-semibold" disabled={uploading} />
        </div>
      </div>

      {/* --- Description --- */}
      <div className="card-header" style={{ marginTop: '1rem', border: 'none', paddingBottom: '0.5rem' }}>
        <h4 className="card-title" style={{ fontSize: '1rem' }}><FileText size={18} /> Description</h4>
      </div>
      <div className="form-grid full-width mb-6">
        <div className="full-width">
          <label className="form-label">Short Details</label>
          <textarea name="details" value={variation.details} onChange={onChange} className="form-input text-blue-700 font-semibold" rows="2" placeholder="Concise summary..." disabled={uploading} />
        </div>
        <div className="full-width">
          <label className="form-label">Long Story</label>
          <textarea name="story" value={variation.story} onChange={onChange} className="form-input text-blue-700 font-semibold" rows="4" placeholder="Full details..." disabled={uploading} />
        </div>
        <div className="full-width">
          <label className="form-label">Style Note</label>
          <textarea name="styleNote" value={variation.styleNote} onChange={onChange} className="form-input text-blue-700 font-semibold" rows="2" placeholder="Styling tips..." disabled={uploading} />
        </div>
      </div>

      {/* --- Warranty --- */}
      <div className="form-grid mb-6">
        <div className="form-group">
          <label className="form-label">Warranty (Years)</label>
          <input type="number" name="warrantyYears" value={variation.warrantyYears} onChange={onChange} className="form-input text-blue-700 font-semibold" disabled={uploading} />
        </div>
        <div className="form-group">
          <label className="form-label">Return Policy (Days)</label>
          <input type="number" name="returnPolicyDays" value={variation.returnPolicyDays} onChange={onChange} className="form-input text-blue-700 font-semibold" disabled={uploading} />
        </div>
      </div>

      {/* --- Specifications --- */}
      <div className="card-header" style={{ marginTop: '1rem', border: 'none', paddingBottom: '0.5rem' }}>
        <h4 className="card-title" style={{ fontSize: '1rem' }}><List size={18} /> Specifications</h4>
      </div>
      <div className="mb-6 p-4 rounded-lg">
        <div className="form-grid items-end mb-4" style={{ gridTemplateColumns: '1fr 1fr auto' }}>
          <div className="form-group">
            <label className="form-label">Key</label>
            <input type="text" name="tempSpecKey" value={variation.tempSpecKey || ''} onChange={onChange} className="form-input text-blue-700 font-semibold" placeholder="e.g. Material" disabled={uploading} />
          </div>
          <div className="form-group">
            <label className="form-label">Value</label>
            <input type="text" name="tempSpecValue" value={variation.tempSpecValue || ''} onChange={onChange} className="form-input text-blue-700 font-semibold" placeholder="e.g. Cotton" disabled={uploading} />
          </div>
          <button type="button" onClick={onAddSpec} className="btn btn-primary" style={{ height: '42px' }} disabled={uploading}>Add Spec</button>
        </div>
        <div className="spec-list">
          {variation.specifications?.map((spec, idx) => (
            <div key={idx} className="spec-tag">
              <span className="spec-key">{spec.key}:</span>
              <span style={{ fontWeight: 600 }}>{spec.value}</span>
              <button type="button" onClick={() => onRemoveSpec(idx)} className="icon-btn hover:text-danger" style={{ padding: '2px', marginLeft: '8px' }} disabled={uploading}><X size={14} /></button>
            </div>
          ))}
          {variation.specifications?.length === 0 && <span className="text-muted text-sm italic">No specifications added.</span>}
        </div>
      </div>

      {/* --- Images --- */}
      <div className="card-header" style={{ marginTop: '1rem', border: 'none', paddingBottom: '0.5rem' }}>
        <h4 className="card-title" style={{ fontSize: '1rem' }}><ImageIcon size={18} /> Images</h4>
      </div>
      <div className="mb-6 p-4 rounded-lg bg-slate-800/50">
        
        {/* Layout Grid */}
        <div className="form-grid items-end mb-4" style={{ gridTemplateColumns: '2fr 1.5fr 100px' }}>
          
          <div className="form-group">
            <label className="form-label mb-2 block text-xs uppercase tracking-wide text-slate-500 font-bold">
               Image Source
            </label>
            
            <div className="flex gap-2 relative">
                <div className="relative w-full">
                    <input 
                        type="url" 
                        name="tempImageUrl"
                        value={previewUrl} 
                        onChange={handleUrlInput}
                        className="form-input w-full bg-slate-900 border border-slate-700 text-blue-400 placeholder-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg py-2.5 px-3 font-medium transition-all" 
                        placeholder="https://..." 
                        readOnly={uploading}
                        disabled={uploading}
                    />
                    {uploading && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-400">
                             <Loader2 className="animate-spin" size={16}/>
                        </div>
                    )}
                </div>

                <div className={`btn btn-secondary px-4 flex items-center justify-center cursor-pointer transition-all ${uploading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-700'}`}>
                    <label className="cursor-pointer flex items-center h-full w-full">
                        <HardDrive size={18} className="text-slate-300" />
                        <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={handleFileUpload}
                            disabled={uploading}
                        />
                    </label>
                </div>
            </div>
            
            <input type="hidden" name="tempPublicId" value={variation.tempPublicId || ''} />

            <div className="mt-2 h-5">
                 {!uploading && previewUrl && (
                    <span className="text-xs text-green-400 font-medium flex items-center gap-1">
                        ✓ Image Ready
                    </span>
                 )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label mb-2 block text-xs uppercase tracking-wide text-slate-500 font-bold">Alt Text</label>
            <input type="text" name="tempImageAlt" value={variation.tempImageAlt || ''} onChange={onChange} className="form-input" placeholder="Description" disabled={uploading} />
          </div>
          
          <div className="form-group">
             <label className="form-label mb-2 block text-xs uppercase tracking-wide text-slate-500 font-bold text-center">Main?</label>
             <div 
               className={`form-input flex items-center justify-center cursor-pointer transition-colors ${variation.tempImageIsPrimary ? 'bg-blue-900/30 border-blue-500/50' : 'bg-slate-800'}`}
               style={{ height: '42px' }}
               onClick={() => !uploading && onChange({ target: { name: 'tempImageIsPrimary', type: 'checkbox', checked: !variation.tempImageIsPrimary } })}
             >
                <input 
                  type="checkbox" 
                  name="tempImageIsPrimary" 
                  checked={variation.tempImageIsPrimary || false} 
                  onChange={onChange} 
                  className="cursor-pointer w-4 h-4 accent-blue-500"
                  onClick={(e) => e.stopPropagation()} 
                  disabled={uploading}
                />
             </div>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button type="button" onClick={onSaveImage} className="btn2 btn-primary w-full" disabled={!previewUrl || uploading}>
            <UploadCloud size={16} className="mr-2" /> 
            {editingImageIndex !== null ? "Update Image List" : "Add to List"}
          </button>
          {editingImageIndex !== null && (
            <button type="button" onClick={onCancelEditImage} className="btn btn-secondary" disabled={uploading}>Cancel</button>
          )}
        </div>

        {/* --- IMAGE GRID WITH "MAKE PRIMARY" OPTION --- */}
        <div className="image-grid">
          {variation.images?.map((img, idx) => (
            <div 
              key={idx} 
              className={`image-card ${editingImageIndex === idx ? 'editing' : ''}`}
              onClick={() => !uploading && onEditImage(idx)}
            >
              <img src={img.url} alt={img.alt} onError={(e) => e.target.src = 'https://placehold.co/150x150?text=No+Image'} />
              
              {/* Primary Label */}
              {img.isPrimary && <span className="primary-label">Primary</span>}
              
              {/* Overlay Actions */}
              <div className="image-overlay flex gap-2">
                
                {/* 🌟 Toggle Primary Button */}
                <button 
                  type="button"
                  onClick={(e) => handleSetImageAsPrimary(e, idx)}
                  className={`icon-btn ${img.isPrimary ? 'bg-yellow-500 text-black' : 'bg-slate-700 text-white hover:bg-yellow-500 hover:text-black'}`}
                  title="Make this the Primary Image"
                  disabled={uploading}
                >
                  <Star size={16} fill={img.isPrimary ? "currentColor" : "none"} />
                </button>

                {/* Delete Button */}
                <button 
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleDeleteClick(idx); }}
                  className="icon-btn"
                  style={{ backgroundColor: 'var(--danger)', color: 'white' }}
                  disabled={uploading}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {variation.images?.length === 0 && <span className="text-muted text-sm italic" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '1rem' }}>No images added yet.</span>}
        </div>
      </div>
    </div>
  );
};

export default VariationDetailsForm;