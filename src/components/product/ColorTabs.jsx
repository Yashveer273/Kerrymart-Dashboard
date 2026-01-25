import React from 'react';
import { Plus, X, Palette } from 'lucide-react';

const ColorTabs = ({ 
  colors, 
  currentColor, 
  setCurrentColor, 
  newColor, 
  setNewColor, 
  onAddColor, 
  onRemoveColor 
}) => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title"><Palette size={20} className="text-pink" /> Color Variations ({colors.length})</h3>
      </div>
      
      {/* Active Tabs */}
      <div className="color-tabs-wrapper">
        {colors.length === 0 && <span className="text-muted italic text-sm">No colors added yet.</span>}
        {colors.map(color => (
          <div 
            key={color.hex} 
            className={`color-tab ${currentColor === color.hex ? 'active' : ''}`}
            onClick={() => setCurrentColor(color.hex)}
          >
            <div className="color-swatch" style={{ backgroundColor: color.hex }}></div>
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
              {color.hex} {color.isPrime && <span className="text-xs ml-1 opacity-75">(Primary)</span>}
            </span>
            <button 
              type="button" 
              onClick={(e) => { e.stopPropagation(); onRemoveColor(color.hex); }}
              className="icon-btn hover:text-danger" 
              style={{ width: '20px', height: '20px', padding: 0, marginLeft: '4px' }}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Add New Color Section - FLEXBOX LAYOUT FOR PERFECT ALIGNMENT */}
      <div style={{ backgroundColor: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
          
          <div className="form-group" style={{ width: 'auto' }}>
            <label className="form-label">Picker</label>
            <input 
              type="color" 
              value={newColor.hex} 
              onChange={(e) => setNewColor({...newColor, hex: e.target.value})} 
              style={{ 
                width: '60px', 
                height: '42px', 
                padding: '0 2px', 
                border: '1px solid var(--border-color)', 
                borderRadius: '6px', 
                background: 'var(--bg-card)', 
                cursor: 'pointer' 
              }} 
            />
          </div>

          <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
            <label className="form-label">Hex Code</label>
            <input 
              type="text" 
              value={newColor.hex} 
              onChange={(e) => setNewColor({...newColor, hex: e.target.value})} 
              className="form-input" 
              style={{ textTransform: 'uppercase' }}
            />
          </div>
          
          {/* Checkbox Group */}
          <div className="form-group" style={{ paddingBottom: '10px' }}>
            <label 
              className="flex items-center gap-2 cursor-pointer text-sm text-main select-none"
              style={{ height: '32px', display: 'flex', alignItems: 'center' }}
            >
              <input 
                type="checkbox" 
                checked={newColor.isPrime} 
                onChange={(e) => setNewColor({...newColor, isPrime: e.target.checked})} 
                style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', cursor: 'pointer' }}
              />
              Set as Primary
            </label>
          </div>

          <div className="form-group">
            <button 
              type="button" 
              onClick={onAddColor} 
              className="btn btn-primary" 
              style={{ height: '42px', padding: '0 1.5rem', whiteSpace: 'nowrap' }}
            >
              <Plus size={18} /> Add Color
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ColorTabs;