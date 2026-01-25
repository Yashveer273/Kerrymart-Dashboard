import React, { useState, useMemo } from 'react';

/**
 * Standard CSS Object Styles
 */
const styles = {
  appContainer: {
    height: '100vh',
    backgroundColor: '#0b0f19',
    fontFamily: 'sans-serif',
    color: '#cbd5e1',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px',
    boxSizing: 'border-box',
    overflow: 'hidden'
  },
  mainHeader: {
    backgroundColor: '#111827',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: '12px 12px 0 0',
    borderBottom: '1px solid #1e293b',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
  },
  showcaseContainer: {
    flex: 1,
    backgroundColor: '#1a1f2e',
    borderRadius: '0 0 12px 12px',
    border: '1px solid #1e293b',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  },
  subHeader: {
    backgroundColor: '#111827',
    padding: '12px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #1e293b'
  },
  scrollArea: {
    flex: 1,
    overflowY: 'auto',
    backgroundColor: '#0f172a'
  },
  graphicLayout: {
    display: 'flex',
    flexDirection: 'row',
    borderBottom: '1px solid #1e293b',
    flexWrap: 'wrap'
  },
  imageSection: {
    width: '320px',
    padding: '24px',
    borderRight: '1px solid #1e293b',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.3)'
  },
  mainImageContainer: {
    width: '100%',
    aspectRatio: '1/1',
    backgroundColor: '#fff',
    borderRadius: '12px',
    position: 'relative',
    border: '1px solid #334155',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: '16px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
  },
  primeBadge: {
    position: 'absolute',
    top: '8px',
    left: '8px',
    backgroundColor: '#fbbf24',
    color: '#111827',
    fontSize: '8px',
    fontWeight: '900',
    padding: '2px 8px',
    borderRadius: '4px',
    textTransform: 'uppercase',
    zIndex: 10
  },
  thumbnail: {
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    border: '2px solid transparent',
    backgroundColor: '#fff',
    cursor: 'pointer',
    objectFit: 'contain',
    transition: 'all 0.2s'
  },
  infoSection: {
    flex: 1,
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  labelMini: {
    fontSize: '8px',
    fontWeight: '900',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.2em',
    marginBottom: '4px'
  },
  priceTag: {
    fontSize: '38px',
    fontWeight: '900',
    color: '#fbbf24',
    lineHeight: '1'
  },
  card: {
    backgroundColor: '#1e293b',
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid #334155',
    flex: 1
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    borderTop: '1px solid #1e293b'
  },
  detailsCell: {
    padding: '32px',
    borderRight: '1px solid #1e293b'
  },
  storyBox: {
    fontSize: '14px',
    color: '#cbd5e1',
    lineHeight: '1.6',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    padding: '16px',
    borderRadius: '8px',
    borderLeft: '4px solid #fbbf24',
    marginBottom: '20px'
  },
  descSubtle: {
    fontSize: '11px',
    color: '#94a3b8',
    lineHeight: '1.5',
    marginBottom: '10px'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '12px'
  },
  th: {
    backgroundColor: '#111827',
    padding: '16px',
    textAlign: 'left',
    fontSize: '9px',
    fontWeight: '900',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    borderBottom: '1px solid #1e293b'
  },
  nestedTable: {
    width: '100%',
    backgroundColor: '#111827',
    borderRadius: '8px',
    marginTop: '4px',
    border: '1px solid #1e293b'
  }
};

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    if (!text) return;
    const textArea = document.createElement("textarea");
    textArea.value = String(text);
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
        console.error("Failed to copy text:", err);
    }
    document.body.removeChild(textArea);
  };

  return (
    <button 
      onClick={handleCopy}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        color: copied ? '#34d399' : '#64748b',
        transition: 'color 0.2s'
      }}
    >
      <span style={{ fontSize: '9px', fontWeight: 'bold', textTransform: 'uppercase' }}>
        {copied ? 'Copied!' : 'Copy'}
      </span>
    </button>
  );
};

const ProductShowcase = ({ product }) => {
  const [viewMode, setViewMode] = useState('graphic');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [manualImage, setManualImage] = useState(null);
  const [expandedRows, setExpandedRows] = useState({});

  const variations = product?.variations || [];
  const currentVariant = variations[activeIdx];

  const toggleRow = (id) => {
    setExpandedRows(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedImage = useMemo(() => {
    if (manualImage) return manualImage;
    if (currentVariant?.images?.length > 0) {
      const primeImg = currentVariant.images.find(img => img.isPrime || img.isPrimary);
      return primeImg ? primeImg.url : currentVariant.images[0].url;
    }
    return '';
  }, [currentVariant, manualImage]);

  const handleVariationChange = (index) => {
    setActiveIdx(index);
    setManualImage(null);
  };

  const baseData = useMemo(() => {
    return [
      { id: 'pid', group: "Global", label: "Product ID", value: product._id },
      { id: 'vname', group: "Vendor", label: "Name", value: product.vendorName },
      { id: 'vid', group: "Vendor", label: "Vendor ID", value: product.vendorId },
      { id: 'pstatus', group: "Status", label: "Publish Status", value: product.publishStatus },
      { id: 'rpolicy', group: "Policy", label: "Return (Days)", value: product.returnPolicyDays },
      { id: 'aby', group: "System", label: "Added By", value: product.addedBy },
      ...variations.map((v, i) => ({
        id: `var-${i}`,
        group: "Variation",
        label: `SKU: ${v.sku}`,
        value: `${v.price.currency} ${v.price.sellingPrice}`,
        isExpandable: true,
        children: [
          { label: "Stock Level", value: v.stock },
          { label: "Style Note", value: v.description.styleNote },
          { label: "Details", value: v.description.details },
          { label: "Story", value: v.description.story }
        ]
      }))
    ];
  }, [product, variations]);

  const filteredData = baseData.filter(item => 
    String(item.value).toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.group.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.showcaseContainer}>
      <div style={styles.subHeader}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '10px', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Asset Viewport</span>
          {product.isSponsored && <span style={{ fontSize: '8px', backgroundColor: '#334155', color: '#fff', padding: '2px 6px', borderRadius: '4px' }}>SPONSORED</span>}
        </div>
        <div style={{ display: 'flex', backgroundColor: '#1f2937', padding: '4px', borderRadius: '8px', border: '1px solid #374151' }}>
          {['graphic', 'table'].map(mode => (
            <button 
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                padding: '4px 16px',
                borderRadius: '6px',
                border: 'none',
                fontSize: '10px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                cursor: 'pointer',
                backgroundColor: viewMode === mode ? '#fbbf24' : 'transparent',
                color: viewMode === mode ? '#111827' : '#94a3b8'
              }}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.scrollArea}>
        {viewMode === 'graphic' ? (
          <div>
            <div style={styles.graphicLayout}>
              <div style={styles.imageSection}>
                <div style={styles.mainImageContainer}>
                  {currentVariant?.images?.find(img => img.url === selectedImage)?.isPrime && (
                    <div style={styles.primeBadge}>Prime Asset</div>
                  )}
                  <img src={selectedImage} style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }} alt="Active" />
                </div>
                
                <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {currentVariant?.images?.map((img, idx) => (
                    <img 
                      key={idx}
                      src={img.url}
                      onClick={() => setManualImage(img.url)}
                      style={{
                        ...styles.thumbnail,
                        borderColor: selectedImage === img.url ? '#fbbf24' : '#334155',
                        opacity: selectedImage === img.url ? 1 : 0.4
                      }}
                      alt="Thumb"
                    />
                  ))}
                </div>

                <div style={{ width: '100%', borderTop: '1px solid #1e293b', paddingTop: '16px' }}>
                  <p style={{ ...styles.labelMini, textAlign: 'center' }}>Variant Selection</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    {variations.map((v, i) => (
                      <button 
                        key={i}
                        onClick={() => handleVariationChange(i)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          border: activeIdx === i ? '2px solid #fbbf24' : '2px solid #334155',
                          backgroundColor: v.productColors.hex,
                          cursor: 'pointer',
                          transform: activeIdx === i ? 'scale(1.1)' : 'scale(1)',
                          transition: 'all 0.2s'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div style={styles.infoSection}>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '8px', color: '#111827', backgroundColor: '#fbbf24', padding: '1px 8px', borderRadius: '3px', fontWeight: 'bold' }}>{product.brand}</span>
                    <span style={{ fontSize: '8px', color: '#64748b', border: '1px solid #334155', padding: '1px 5px', borderRadius: '3px' }}>{product.category}</span>
                  </div>
                  
                  <h1 style={{ fontSize: '42px', fontWeight: '900', margin: '4px 0', color: '#fff', letterSpacing: '-0.02em' }}>{product.name}</h1>
                  
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '4px' }}>
                    <p style={{ fontSize: '10px', color: '#64748b', fontWeight: 'bold', letterSpacing: '0.1em' }}>SKU: {currentVariant.sku}</p>
                    <div style={{ width: '1px', height: '10px', backgroundColor: '#334155' }}></div>
                    <p style={{ fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>CLASS: {product.category}</p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '16px' }}>
                    <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#475569', textTransform: 'uppercase' }}>Tags:</span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {product.tags.map(t => (
                        <span key={t} style={{ fontSize: '8px', color: '#fbbf24', backgroundColor: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)', padding: '2px 8px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', backgroundColor: '#111827', padding: '24px', borderRadius: '16px', border: '1px solid #1e293b', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <h3 style={{ ...styles.labelMini, color: '#fbbf24' }}>Registry Snapshot</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <p style={{ fontSize: '11px', color: '#94a3b8' }}>Brand Name — <span style={{ color: '#fff', fontWeight: 'bold' }}>{product.brand}</span></p>
                      <p style={{ fontSize: '11px', color: '#94a3b8' }}>Category — <span style={{ color: '#fff', fontWeight: 'bold' }}>{product.category}</span></p>
                      <p style={{ fontSize: '11px', color: '#94a3b8' }}>Subcategory — <span style={{ color: '#fff', fontWeight: 'bold' }}>{product.subCategory}</span></p>
                      <div style={{ marginTop: '8px' }}>
                        <p style={{ fontSize: '9px', fontWeight: 'bold', color: '#475569', marginBottom: '4px', textTransform: 'uppercase' }}>Keywords:</p>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {product.keywords?.map(k => <span key={k} style={{ fontSize: '9px', color: '#64748b', backgroundColor: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>#{k}</span>)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderLeft: '1px solid #1e293b', paddingLeft: '24px' }}>
                    <h3 style={{ ...styles.labelMini, color: '#fbbf24' }}>Pricing Logic</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <p style={{ fontSize: '11px', color: '#94a3b8' }}>Selling Price — <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>{currentVariant.price.currency} {currentVariant.price.sellingPrice.toLocaleString()}</span></p>
                      <p style={{ fontSize: '11px', color: '#94a3b8' }}>MRP — <span style={{ color: '#64748b', textDecoration: 'line-through' }}>{currentVariant.price.currency} {currentVariant.price.mrp.toLocaleString()}</span></p>
                      <p style={{ fontSize: '11px', color: '#94a3b8' }}>Discount Percentage — <span style={{ color: '#10b981', fontWeight: 'bold' }}>{currentVariant.price.discountPercentage}% OFF</span></p>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={styles.card}>
                    <span style={styles.labelMini}>Vendor Instance</span>
                    <div style={{ color: '#fff', fontSize: '13px', fontWeight: 'bold' }}>{product.vendorName}</div>
                    <div style={{ color: '#475569', fontSize: '9px', marginTop: '4px' }}>GUID: {product.vendorId}</div>
                  </div>
                  <div style={styles.card}>
                    <span style={styles.labelMini}>Rating Index</span>
                    <div style={{ color: '#fff', fontSize: '13px', fontWeight: 'bold' }}>
                      {product.productRatings.toFixed(1)} <span style={{ color: '#fbbf24' }}>★</span>
                      <span style={{ color: '#64748b', fontSize: '10px', marginLeft: '6px' }}>({product.ratingCount} Records)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.detailsGrid}>
               <div style={{ ...styles.detailsCell, flex: 1.5 }}>
                  <h3 style={{ ...styles.labelMini, color: '#fbbf24' }}>Asset Narrative</h3>
                  <div style={styles.storyBox}>
                    {currentVariant.description.story}
                  </div>
                  
                  <h3 style={styles.labelMini}>System Specifications</h3>
                  <div style={{ marginTop: '12px' }}>
                    {currentVariant.specifications.map((s, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #1e293b' }}>
                        <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase' }}>{s.key}</span>
                        <span style={{ fontSize: '10px', color: '#fff', fontWeight: 'bold' }}>{s.value}</span>
                      </div>
                    ))}
                  </div>
               </div>

               <div style={styles.detailsCell}>
                  <h3 style={styles.labelMini}>Operational Parameters</h3>
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ ...styles.labelMini, color: '#94a3b8' }}>Merchandising Context</p>
                    <p style={styles.descSubtle}>{currentVariant.description.styleNote}</p>
                    <p style={{ ...styles.labelMini, color: '#94a3b8', marginTop: '12px' }}>Structural Logic</p>
                    <p style={styles.descSubtle}>{currentVariant.description.details}</p>
                  </div>

                  <h3 style={styles.labelMini}>Registry State</h3>
                  {[
                    { l: "Stock on Hand", v: `${currentVariant.stock} items` },
                    { l: "Protection Cycle", v: `${product.warrantyYears} Year(s)` },
                    { l: "Reverse Logistics", v: `${product.returnPolicyDays} Day Window` },
                    { l: "Publish Status", v: product.publishStatus },
                    { l: "Added By", v: product.addedBy.toUpperCase() }
                  ].map((x, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #1e293b' }}>
                      <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#64748b' }}>{x.l}</span>
                      <span style={{ fontSize: '10px', fontWeight: '900', color: '#e2e8f0' }}>{x.v}</span>
                    </div>
                  ))}
               </div>

               <div style={{ ...styles.detailsCell, borderRight: 'none' }}>
                  <h3 style={styles.labelMini}>Data Integrity</h3>
                  <div style={{ backgroundColor: '#111827', padding: '16px', borderRadius: '12px', border: '1px solid #1e293b' }}>
                    <div style={{ marginBottom: '12px' }}>
                      <p style={{ fontSize: '8px', color: '#475569', fontWeight: '900' }}>CREATION_TIMESTAMP</p>
                      <code style={{ fontSize: '9px', color: '#fbbf24' }}>{product.createdAt.$date}</code>
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                      <p style={{ fontSize: '8px', color: '#475569', fontWeight: '900' }}>LIVE_DEPLOYMENT</p>
                      <code style={{ fontSize: '9px', color: '#94a3b8' }}>{product.publishDate.$date}</code>
                    </div>
                    <div>
                      <p style={{ fontSize: '8px', color: '#475569', fontWeight: '900' }}>ADMIN_ASSIGNED</p>
                      <code style={{ fontSize: '9px', color: '#94a3b8' }}>{product.addedBy.toUpperCase()}</code>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div style={{ padding: '24px' }}>
            <input 
              type="text" 
              placeholder="Query registry nodes (group, key, value)..."
              style={{ width: '100%', padding: '14px', backgroundColor: '#1a1f2e', border: '1px solid #334155', borderRadius: '8px', color: '#fff', marginBottom: '20px', outline: 'none', fontSize: '12px' }}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={{ ...styles.th, width: '40px' }}></th>
                  <th style={styles.th}>Registry Cluster</th>
                  <th style={styles.th}>Property</th>
                  <th style={{ ...styles.th, textAlign: 'right' }}>State Value</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row) => (
                  <React.Fragment key={row.id}>
                    <tr 
                      onClick={() => row.isExpandable && toggleRow(row.id)}
                      style={{ 
                        borderBottom: '1px solid #1e293b',
                        cursor: row.isExpandable ? 'pointer' : 'default',
                        backgroundColor: expandedRows[row.id] ? '#1e293b' : 'transparent',
                        transition: 'background-color 0.2s'
                      }}
                    >
                      <td style={{ padding: '12px 16px', color: '#fbbf24', fontSize: '10px' }}>
                        {row.isExpandable ? (expandedRows[row.id] ? '▼' : '▶') : ''}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ fontSize: '8px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px', backgroundColor: '#1e293b', color: '#fbbf24' }}>
                          {row.group}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', color: '#94a3b8', fontWeight: 'bold' }}>{row.label}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'right', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                        {row.value}
                        <CopyButton text={row.value} />
                      </td>
                    </tr>
                    {row.isExpandable && expandedRows[row.id] && (
                      <tr>
                        <td colSpan="4" style={{ padding: '0 16px 12px 56px' }}>
                          <table style={styles.nestedTable}>
                            <tbody>
                              {row.children.map((child, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid #1e293b' }}>
                                  <td style={{ padding: '8px 12px', fontSize: '10px', color: '#64748b' }}>{child.label}</td>
                                  <td style={{ padding: '8px 12px', fontSize: '10px', color: '#cbd5e1', textAlign: 'right' }}>{child.value}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default function ProductsView() {
  const [productData] = useState({
    "_id": "696f3f0ad859ac22acab8761",
    "name": "Cosmetic Glow Serum",
    "brand": "EZ-GLOW",
    "category": "Dermatology",
    "subCategory": "Facial Serums",
    "vendorId": "VEN-2024-C202",
    "vendorName": "Cosmetic Kings India",
    "addedBy": "ram",
    "vendorRating": 0,
    "productRatings": 4.8,
    "ratingCount": 124,
    "publishStatus": "Published",
    "isSponsored": false,
    "searchBoostScore": 0,
    "totalSales": 0,
    "suggestedProducts": [],
    "isFeatured": false,
    "isPopular": true,
    "isTrending": true,
    "warrantyYears": 1,
    "returnPolicyDays": 2,
    "keywords": ["radiance", "hydration", "anti-aging"],
    "tags": ["organic", "vegan-friendly", "luxury", "serum"],
    "publishDate": { "$date": "2026-01-20T08:38:34.830Z" },
    "createdAt": { "$date": "2026-01-20T08:38:34.833Z" },
    "variations": [
      {
        "stock": 12, 
        "sku": "glow-blue-001",
        "productColors": { "hex": "#4F46E5" },
        "images": [
          { "url": "https://i.pinimg.com/736x/21/2f/e3/212fe329ea84430b608983091f843eed.jpg", "isPrime": false },
          { "url": "https://i.pinimg.com/736x/2c/31/85/2c31853f6517997935402283e74889c2.jpg", "isPrimary": true }
        ],
        "price": { 
          "sellingPrice": 5709, 
          "mrp": 7500,
          "discountPercentage": 24,
          "currency": "INR" 
        },
        "description": { 
          "story": "The Cosmetic Glow Serum is engineered with a proprietary blend of botanicals designed to rejuvenate the skin's natural barrier. It provides deep hydration without the heavy residue of traditional oils.", 
          "styleNote": "Ideal for evening routines under heavy moisturizers.", 
          "details": "High-viscosity sapphire extract mixed with cold-pressed jojoba."
        },
        "specifications": [
          { "key": "Volume", "value": "50ml" },
          { "key": "Skin Type", "value": "All Types" },
          { "key": "PH Level", "value": "5.5" }
        ]
      },
      {
        "stock": 5, 
        "sku": "glow-gold-002",
        "productColors": { "hex": "#D4AF37" },
        "images": [
          { "url": "https://i.pinimg.com/736x/88/44/e0/8844e05203367b07c807d9f7a77d7d34.jpg", "isPrime": true },
          { "url": "https://i.pinimg.com/736x/6b/63/0e/6b630e62055660851e44445851f50a8b.jpg", "isPrimary": false }
        ],
        "price": { 
          "sellingPrice": 5999, 
          "mrp": 8999,
          "discountPercentage": 33,
          "currency": "INR" 
        },
        "description": { 
          "story": "Infused with 24K gold flakes, this variant provides a luminescent finish that captures light, perfect for those seeking a premium radiance. Experience luxury skin therapy in every drop.", 
          "styleNote": "Best used as a base before applying mineral foundation.", 
          "details": "Pure 24K edible gold particles suspended in organic hyaluronic acid."
        },
        "specifications": [
          { "key": "Finish", "value": "Metallic Glow" },
          { "key": "Fragrance", "value": "Sandalwood" }
        ]
      }
    ]
  });

  return (
    <div style={styles.appContainer}>
      <header style={styles.mainHeader}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ margin: 0, fontSize: '14px', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.4em' }}>Inventory Console</h1>
          <span style={{ fontSize: '9px', color: '#475569', fontWeight: 'bold', marginTop: '4px' }}>ENTERPRISE ASSET MANAGEMENT</span>
        </div>
      </header>
      <ProductShowcase product={productData} />
    </div>
  );
}