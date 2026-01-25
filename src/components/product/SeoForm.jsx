import React from 'react';
import { Search } from 'lucide-react';

const SeoForm = ({ formData, onChange }) => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title"><Search size={20} /> SEO & Metadata</h3>
      </div>
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Keywords (Comma separated)</label>
          <textarea 
            name="seoKeywordsInput" 
            value={formData.seoKeywordsInput} 
            onChange={onChange} 
            className="form-input text-blue-700 font-semibold" 
            rows="2" 
            placeholder="e.g. cotton shirt, summer wear, casual"
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Internal Tags</label>
          <textarea 
            name="internalTagsInput" 
            value={formData.internalTagsInput} 
            onChange={onChange} 
            className="form-input text-blue-700 font-semibold" 
            rows="2" 
            placeholder="e.g. new-arrival, best-seller"
          />
        </div>
      </div>
    </div>
  );
};

export default SeoForm;