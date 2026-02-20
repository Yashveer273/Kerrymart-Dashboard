// src/pages/CreateProduct.jsx
import React, { useState, useMemo, useEffect } from "react";
import BasicInfoForm from "../components/product/BasicInfoForm";
import ColorTabs from "../components/product/ColorTabs";
import VariationDetailsForm from "../components/product/VariationDetailsForm";
import SeoForm from "../components/product/SeoForm";
import { 
  createProduct, 
  updateProduct,    // 👈 Added
  getProductById,   // 👈 Added
  fetchVendors, 
  fetchCategories, 
  fetchProductStatuses, 
  fetchBadges, 
  fetchAudiences 
} from "../Api";
import { useNavigate, useParams, useLocation } from "react-router-dom"; // 👈 Added hooks

// --- Helpers ---
const slugify = (text) => {
  if (!text) return "";
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
};

const parseStringArray = (str) => {
  if (!str) return [];
  return str.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
};

// --- Popup Component ---
const PopupMessage = ({ message, isError, visible }) => {
  if (!visible) return null;
  return (
    <div className={`popup-notification ${isError ? 'popup-error' : 'popup-success'}`}>
      {message}
    </div>
  );
};

// --- Main Component ---
const CreateProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();       // 👈 Get ID (if editing)
  const location = useLocation();   // 👈 Get passed state
  const isEditMode = Boolean(id);   // 👈 Determine Mode

  const [loading, setLoading] = useState(isEditMode); // Start loading true if editing
  const [popup, setPopup] = useState({ message: "", isError: false, visible: false });
  const [editingImageIndex, setEditingImageIndex] = useState(null);

  // --- Dynamic Options ---
  const [dropdownOptions, setDropdownOptions] = useState({
    vendors: [], categories: [], statuses: [], badges: [], audiences: []
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [vendors, categories, statuses, badges, audiences] = await Promise.all([
          fetchVendors(), fetchCategories(), fetchProductStatuses(), fetchBadges(), fetchAudiences()
        ]);
        setDropdownOptions({ vendors, categories, statuses, badges, audiences });
      } catch (error) {
        console.error("Failed to load data", error);
      }
    };
    loadData();
  }, []);

  // --- Initial State Factory ---
  const getInitialVariationData = () => ({
    stock: "", inStock: false,
    price: { mrp: "", sellingPrice: 0, discountPercent: "", currency: "INR" },
    images: [], specifications: [],
    story: "", details: "", styleNote: "", warrantyYears: "", returnPolicyDays: "",
    tempImageUrl: "", tempImageAlt: "", tempImageIsPrimary: false,
    tempSpecKey: "", tempSpecValue: ""
  });

  // --- Main State ---
  const initialFormData = useMemo(() => ({
    name: "", slug: "", category: "", subCategory: "",
    vendorId: "", vendorName: "", publishStatus: "Draft",
    badges: ["POPULAR_PRODUCTS"], targetAudience: "All", brand: "", highlightHeading: "",
    seoKeywordsInput: "", internalTagsInput: "", warrantyYears: "", returnPolicyDays: "",
    productColors: [], variationData: {}, 
  }), []);

  const [formData, setFormData] = useState(initialFormData);
  const [currentVariationHex, setCurrentVariationHex] = useState(null);
  
  // Independent State for "Add Color" form
  const [newColor, setNewColor] = useState({ hex: "#4f46e5", isPrime: false });

  // --- Effects ---
  useEffect(() => {
    if (!currentVariationHex && formData.productColors.length > 0) {
      setCurrentVariationHex(formData.productColors.find(c => c.isPrime)?.hex || formData.productColors[0].hex);
    } else if (formData.productColors.length === 0) {
      setCurrentVariationHex(null);
    }
  }, [formData.productColors, currentVariationHex]);

  // ✅ NEW: LOAD EDIT DATA EFFECT
  useEffect(() => {
    if (!isEditMode) return;

    const initEditData = async () => {
      try {
        let product = location.state?.product;

        // Fallback to API if no state passed
        if (!product) {
          const res = await getProductById(id);
          product = res.product || res;
        }

        // 1. Reconstruct Product Colors
        // Backend stores variations array. Each variation has a 'productColors' object inside it.
        const colors = product.variations.map(v => ({
          hex: v.productColors.hex, 
          isPrime: v.productColors.isPrime || false
        }));

        // 2. Reconstruct Variation Data Map
        const varDataMap = {};
        product.variations.forEach(v => {
          const hex = v.productColors.hex;
          varDataMap[hex] = {
            PV_id:v.PV_id,
            stock: v.stock,
            inStock: v.inStock,
            price: {
              mrp: v.price.mrp,
              sellingPrice: v.price.sellingPrice,
              discountPercent: v.price.discountPercent,
              currency: v.price.currency
            },
            images: v.images || [],
            specifications: v.specifications || [],
            story: v.description?.story || "",
            details: v.description?.details || "",
            styleNote: v.description?.styleNote || "",
            // These top-level props might need to be stored per variation in your UI state structure
            // depending on how you want to edit them, but typically warranty is product-level.
            // For now we just load them into the form state below.
            
            tempImageUrl: "", tempImageAlt: "", tempImageIsPrimary: false, tempSpecKey: "", tempSpecValue: ""
          };
        });

        // 3. Set Primary Color for UI
        const primaryColor = colors.find(c => c.isPrime)?.hex || colors[0]?.hex;
        
        // 4. Update Form State
        setFormData({
          name: product.name || "",
          slug: product.slug || "",
          category: product.category || "",
          subCategory: product.subCategory || "",
          vendorId: product.vendorId || "",
          vendorName: product.vendorName || "",
          publishStatus: product.publishStatus || "Draft",
          badges: product.badges || [],
          targetAudience: product.targetAudience || "All",
          brand: product.brand || "",
          highlightHeading: product.highlightHeading || "",
          warrantyYears: product.warrantyYears || "", 
          returnPolicyDays: product.returnPolicyDays || "",
          seoKeywordsInput: product.keywords ? product.keywords.join(", ") : "",
          internalTagsInput: product.tags ? product.tags.join(", ") : "",
          productColors: colors,
          variationData: varDataMap
        });
        
        // Update tabs immediately
        setCurrentVariationHex(primaryColor);

      } catch (error) {
        console.error("Error loading product:", error);
        showPopup("Failed to load product details", true);
      } finally {
        setLoading(false);
      }
    };

    initEditData();
  }, [id, isEditMode, location.state]);


  // --- Handlers ---
  const showPopup = (message, isError = false) => {
    setPopup({ message, isError, visible: true });
    setTimeout(() => setPopup(p => ({ ...p, visible: false })), 5000);
  };

  const handleInputChange = (e) => {
    const target = e.target || e;
    const { name, value } = target;
    if (name === "name") {
      setFormData(prev => ({ ...prev, name: value, slug: slugify(value) }));
    } else if (name === "vendorId") {
      const selectedVendor = dropdownOptions.vendors.find(v => (v.id || v._id) === value);
      setFormData(prev => ({ ...prev, vendorId: value, vendorName: selectedVendor ? selectedVendor.name : "" }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // --- Color Logic ---
  const handleAddColor = () => {
    const hex = newColor.hex.toUpperCase();
    
    if (formData.productColors.some(c => c.hex === hex)) {
      return showPopup("Color already exists", true);
    }
    
    const colorObj = { hex, isPrime: newColor.isPrime };
    
    setFormData(prev => ({
      ...prev,
      productColors: newColor.isPrime 
        ? [...prev.productColors.map(c => ({...c, isPrime: false})), colorObj]
        : [...prev.productColors, colorObj],
      variationData: { ...prev.variationData, [hex]: getInitialVariationData() }
    }));
    
    setCurrentVariationHex(hex);
    setNewColor({ hex: "#4f46e5", isPrime: false });
  };

  const handleRemoveColor = (hex) => {
    setFormData(prev => {
      const newData = { ...prev.variationData };
      delete newData[hex];
      return {
        ...prev,
        productColors: prev.productColors.filter(c => c.hex !== hex),
        variationData: newData
      };
    });
  };

  const handleSetPrimaryColor = (hexToSet) => {
    setFormData(prev => ({
      ...prev,
      productColors: prev.productColors.map(c => ({
        ...c,
        isPrime: c.hex === hexToSet
      }))
    }));
    showPopup(`${hexToSet} is now the Primary Color.`, false);
  };

  // --- Variation Data Logic ---
  const handleVariationChange = (e) => {
    if (!currentVariationHex) return;
    const { name, value, type, checked } = e.target;
    const currentData = formData.variationData[currentVariationHex];
    
    if (["mrp", "discountPercent", "currency"].includes(name)) {
        let cleanValue = name !== 'currency' ? value.replace(/[^0-9.]/g, "") : value;
        const newMrp = name === 'mrp' ? cleanValue : currentData.price.mrp;
        const newDisc = name === 'discountPercent' ? cleanValue : currentData.price.discountPercent;
        const newCurr = name === 'currency' ? cleanValue : currentData.price.currency;
        const calcMrp = Number(newMrp) || 0;
        const calcDisc = Math.min(100, Math.max(0, Number(newDisc) || 0));
        const sellingPrice = Math.max(0, calcMrp - (calcMrp * (calcDisc / 100)));

        setFormData(prev => ({
            ...prev,
            variationData: {
                ...prev.variationData,
                [currentVariationHex]: {
                    ...currentData,
                    price: { mrp: newMrp, discountPercent: newDisc, sellingPrice, currency: newCurr }
                }
            }
        }));
    } else {
        const val = type === 'checkbox' ? checked : value;
        setFormData(prev => ({
            ...prev,
            variationData: {
                ...prev.variationData,
                [currentVariationHex]: {
                    ...currentData,
                    [name]: val,
                    inStock: name === 'stock' ? Number(val) > 0 : currentData.inStock
                }
            }
        }));
    }
  };

  // --- Specs ---
  const handleAddSpec = () => {
    const v = formData.variationData[currentVariationHex];
    if(!v.tempSpecKey || !v.tempSpecValue) return showPopup("Enter key and value", true);
    setFormData(prev => ({
        ...prev,
        variationData: {
            ...prev.variationData,
            [currentVariationHex]: {
                ...v,
                specifications: [...v.specifications, { key: v.tempSpecKey, value: v.tempSpecValue }],
                tempSpecKey: "", tempSpecValue: ""
            }
        }
    }));
  };

  const handleRemoveSpec = (idx) => {
    setFormData(prev => ({
        ...prev,
        variationData: {
            ...prev.variationData,
            [currentVariationHex]: {
                ...prev.variationData[currentVariationHex],
                specifications: prev.variationData[currentVariationHex].specifications.filter((_, i) => i !== idx)
            }
        }
    }));
  };

  // --- Images ---
  const handleCancelEdit = () => {
    setEditingImageIndex(null);
    // Clear temp fields
    const fakeEvent = (n, v, t, c) => ({ target: { name: n, value: v, type: t, checked: c }});
    handleVariationChange(fakeEvent("tempImageUrl", ""));
    handleVariationChange(fakeEvent("tempImageAlt", ""));
    handleVariationChange(fakeEvent("tempImageIsPrimary", "", "checkbox", false));
  };

  const handleSaveImage = () => {
    const v = formData.variationData[currentVariationHex];
    if(!v.tempImageUrl) return showPopup("Image URL required", true);
    
    const newImg = { url: v.tempImageUrl, alt: v.tempImageAlt, isPrimary: v.tempImageIsPrimary };
    let newImages = [...v.images];
    if(newImg.isPrimary) newImages = newImages.map(img => ({...img, isPrimary: false}));
    
    if(editingImageIndex !== null) {
        newImages[editingImageIndex] = newImg;
    } else {
        newImages.push(newImg);
    }

    setFormData(prev => ({
        ...prev,
        variationData: {
            ...prev.variationData,
            [currentVariationHex]: {
                ...v,
                images: newImages,
                tempImageUrl: "", tempImageAlt: "", tempImageIsPrimary: false
            }
        }
    }));
    setEditingImageIndex(null);
  };

  const handleEditImage = (idx) => {
    const img = formData.variationData[currentVariationHex].images[idx];
    setEditingImageIndex(idx);
    const fakeEvent = (n, v, t="text", c=false) => ({ target: { name: n, value: v, type: t, checked: c }});
    handleVariationChange(fakeEvent("tempImageUrl", img.url));
    handleVariationChange(fakeEvent("tempImageAlt", img.alt));
    handleVariationChange(fakeEvent("tempImageIsPrimary", "", "checkbox", img.isPrimary));
  };

  const handleRemoveImage = (idx) => {
    const v = formData.variationData[currentVariationHex];
    setFormData(prev => ({
        ...prev,
        variationData: {
            ...prev.variationData,
            [currentVariationHex]: {
                ...v,
                images: v.images.filter((_, i) => i !== idx)
            }
        }
    }));
    if(editingImageIndex === idx) setEditingImageIndex(null);
  };

  // --- Submit ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return showPopup("Please fill in Product Name", true);
    if (formData.productColors.length === 0) return showPopup("Please add at least one color.", true);
    
    const primaryColorCheck = formData.productColors.find((c) => c.isPrime);
    if (!primaryColorCheck) return showPopup("Set exactly one Primary Color.", true);

    for (const color of formData.productColors) {
        const v = formData.variationData[color.hex];
        if (!v.images.some(img => img.isPrimary)) {
            return showPopup(`Color ${color.hex} needs a primary image.`, true);
        }
    }

    setLoading(true);
    try {
        const keywords = parseStringArray(formData.seoKeywordsInput);
        const tags = parseStringArray(formData.internalTagsInput);
        
        const variations = formData.productColors.map((colorItem) => {
            const vDetails = formData.variationData[colorItem.hex];
            
            return {
                PV_id:vDetails.PV_id,
                size: "", 
                stock: Number(vDetails.stock) || 0,
                slug: slugify(`${formData.name}-${colorItem.hex}`),
                productColors: colorItem,
                images: vDetails.images,
                specifications: vDetails.specifications,
                price: {
                    mrp: Number(vDetails.price.mrp) || 0,
                    sellingPrice: vDetails.price.sellingPrice,
                    discountPercent: Number(vDetails.price.discountPercent) || 0,
                    currency: vDetails.price.currency,
                },
                isActive: true,
                inStock: (Number(vDetails.stock) || 0) > 0,
                description: {
                    story: vDetails.story,
                    details: vDetails.details,
                    styleNote: vDetails.styleNote,
                },
            };
        });
        const productData = {
            name: formData.name,
            brand: formData.brand,
            category: formData.category,
            subCategory: formData.subCategory,
            badges: formData.badges,
            targetAudience: formData.targetAudience,
            highlightHeading: formData.highlightHeading,
            warrantyYears: Number(formData.warrantyYears) || 0,
            returnPolicyDays: Number(formData.returnPolicyDays) || 10,
            variations: variations,
            vendorId: formData.vendorId,
            vendorName: formData.vendorName,
            publishStatus: formData.publishStatus,
            keywords: keywords,
            tags: tags,
            addedBy: "admin", 
        };
        // ✅ SWITCH BETWEEN UPDATE AND CREATE
        if (isEditMode) {
          await updateProduct(id, productData);
          showPopup("Product Updated Successfully!");
          // Optional: redirect after short delay
          setTimeout(() => navigate("/products"), 1500); 
        } else {
          await createProduct(productData);
          showPopup("Product Created Successfully!");
          // Clear Form Only on Create
          setFormData(initialFormData);      
          setCurrentVariationHex(null);      
          setNewColor({ hex: "#4f46e5", isPrime: false }); 
          setEditingImageIndex(null);        
        }

    } catch (error) {
        console.error(error);
        showPopup(`Failed to ${isEditMode ? "update" : "create"} product`, true);
    } finally {
        setLoading(false);
    }
  };

  const currentVariation = formData.variationData[currentVariationHex] || getInitialVariationData();
  const isCurrentVariationPrimary = formData.productColors.find((c) => c.hex === currentVariationHex)?.isPrime || false;
  return (
    <div>
      <div className="products-header">
        <div>
           <button
          onClick={() => navigate(-1)} 
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            color: '#fbbf24',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 'bold',
            padding: '4px 8px',
            borderRadius: '4px',
            textTransform: 'uppercase'
          }}
        >
          ← Back
        </button>
           {/* ✅ DYNAMIC TITLE */}
           <h1 className="page-title">{isEditMode ? "Edit Product" : "Create Product"}</h1>
           <p className="page-subtitle">
             {isEditMode ? `Updating Product #${id.slice(-6)}` : "Add new inventory with multi-color variations."}
           </p>

        </div>
      </div>

      <PopupMessage {...popup} />

      <form onSubmit={handleSubmit} className="space-y-6">
        <BasicInfoForm formData={formData} onChange={handleInputChange} options={dropdownOptions} />
        
        <ColorTabs 
            colors={formData.productColors}
            currentColor={currentVariationHex}
            setCurrentColor={setCurrentVariationHex}
            newColor={newColor} 
            setNewColor={setNewColor} 
            onAddColor={handleAddColor}
            onRemoveColor={handleRemoveColor}
        />

        <VariationDetailsForm 
            variation={currentVariation}
            currentHex={currentVariationHex}
            onChange={handleVariationChange}
            isPrimary={isCurrentVariationPrimary}
            onSetPrimary={handleSetPrimaryColor}
            onAddSpec={handleAddSpec}
            onRemoveSpec={handleRemoveSpec}
            onSaveImage={handleSaveImage}
            onEditImage={handleEditImage}
            onRemoveImage={handleRemoveImage}
            editingImageIndex={editingImageIndex}
            onCancelEditImage={handleCancelEdit} 
        />

        <SeoForm formData={formData} onChange={handleInputChange} />

        <div className="submit-container">
            <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Saving..." : (isEditMode ? "Update Product" : "Create Product")}
            </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProduct;