  // src/Api.jsx
  import axios from "axios";
  
  // ------------------------------------------------------------------
  // ⚠️ IMPORTANT: Set your Base URL
  // Replace with the actual URL of your backend API
  // ------------------------------------------------------------------

  const BASE_URL = "http://192.168.1.10:5000"; 
  // const BASE_URL = "http://192.168.1.15:5000";

  // Utility function to get the base configuration for API calls
  const getConfig = (isAdmin = false) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
        ...(isAdmin && { role: "admin" }),
      },
    };
    return config;
  };

  export const getConfig2 = (authRequired) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };
    if (authRequired) {
      const token =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTJjNzE4YWE0NzllNGY5N2NhMjMxMmMiLCJpYXQiOjE3NjQ1MjAzMzAsImV4cCI6MTc2NTEyNTEzMH0.zXJnKKIB-xkK2-ZVD2UvOslnDuciv5yNhkBXvyZfpOQ";
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    }

    return config;
  };

  // ==========================================
  // 🚀 PUBLIC API CALLS
  // ==========================================

  // export const getProducts = async (params = {}) => {
  //   try {
  //     const response = await axios.get(`${BASE_URL}/api/products`, { params });
  //     return response.data;
  //   } catch (error) {
  //     console.error(
  //       "Error fetching products:",
  //       error.response?.data || error.message,
  //     );
  //     throw error.response?.data || error.message;
  //   }
  // };
  export const getProductsAdmin = async (params = {}) => {
    try {
      const response = await axios.get(`${BASE_URL}/api/products/getproductsadmin`, { params });
      return response.data;
    } catch (error) {
      console.error(
        "Error fetching products:",
        error.response?.data || error.message,
      );
      throw error.response?.data || error.message;
    }
  };

  
  export const getProductBySlug = async (slug) => {
    try {
      const response = await axios.get(`${BASE_URL}/slug${slug}`);

      return response.data;
    } catch (error) {
      console.error(
        `Error fetching product with slug ${slug}:`,
        error.response?.data || error.message,
      );
      throw error.response?.data || error.message;
    }
  };

  // ==========================================
  // 🔒 ADMIN API CALLS
  // ==========================================

  export const createProduct = async (productData) => {
    console.log(JSON.stringify(productData));
    try {
      const response = await axios.post(
        `${BASE_URL}/api/products`,
        productData,
        getConfig(true),
      );
      return response.data;
    } catch (error) {
      console.error(
        "Error creating product:",
        error.response?.data || error.message,
      );
      throw error.response?.data || error.message;
    }
  };

  export const updateProduct = async (productId, updateData) => {
    try {
      const response = await axios.put(
        `${BASE_URL}/api/products/${productId}`, // ✅ FIXED
        updateData,
        getConfig(true),
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error updating product ${productId}:`,
        error.response?.data || error.message,
      );
      throw error.response?.data || error.message;
    }
  };


  export const updateProductStatus = async (productId, publishStatus) => {
    try {
      const response = await axios.patch(
        `${BASE_URL}/status/${productId}`,
        { publishStatus },
        getConfig(true),
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error updating product status ${productId}:`,
        error.response?.data || error.message,
      );
      throw error.response?.data || error.message;
    }
  };

  export const deleteProduct = async (productId) => {
    try {
      const response = await axios.delete(
        `${BASE_URL}/api/products/${productId}`,
        getConfig(true),
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error deleting product ${productId}:`,
        error.response?.data || error.message,
      );
      throw error.response?.data || error.message;
    }
  };

  export const buyProduct = async (purchaseData) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/productb/buy`,
        purchaseData,
        getConfig2(true),
      );
      return response.data;
    } catch (error) {
      console.error(
        "Error while purchasing product:",
        error.response?.data || error.message,
      );
      throw error.response?.data || error.message;
    }
  };

  export async function fetchSearchSuggestions(searchTerm) {
    if (!searchTerm || searchTerm.length < 2) return [];
    try {
      const res = await fetch(
        `${BASE_URL}/api/productsSearch/search-suggestions?q=${encodeURIComponent(searchTerm)}`,
      );
      if (!res.ok) throw new Error("Failed to fetch suggestions");
      const data = await res.json();
      return data || [];
    } catch (err) {
      console.error("Error fetching suggestions:", err);
      return [];
    }
  }

  export async function fetchSearchProducts(searchQuery) {
    try {
      const res = await fetch(
        `${BASE_URL}/api/productsSearch/search?q=${encodeURIComponent(searchQuery)}`,
      );
      if (!res.ok) throw new Error("Failed to fetch search results");
      const data = await res.json();
      // const results = await decryptResponse(data); // Uncomment if using decryption
      const results = data; // Assuming data is plain JSON for now if utils missing
      return results.products || (Array.isArray(results) ? results : []);
    } catch (err) {
      console.error("Error fetching search results:", err);
      return [];
    }
  }

  // ==========================================================
  // 👇 NEW HELPERS FOR UI (Append these to your file)
  // ==========================================================

  export const fetchVendors = async () => {
    // Replace with real API call: return axios.get(`${BASE_URL}/api/vendors`).then(res => res.data);
    return [
      { id: "VEN-2023-A789", name: "Global Distributors Inc." },
      { id: "VEN-2024-B101", name: "Tech Solutions LLC" },
      { id: "VEN-2024-C202", name: "Cosmetic Kings India" },
      { id: "VEN-2025-D303", name: "Fashion Forward Co." },
    ];
  };

  export const fetchCategories = async () => {
    return [
      { name: "Electronics" },
      { name: "Mobile Phones & Accessories" },
      { name: "Clothing & Apparel" },
      { name: "Beauty, Health & Personal Care (Cosmetics)" },
      { name: "Home & Kitchen" },
      { name: "Books & Media" },
    ];
  };

  export const fetchProductStatuses = async () => {
    return ["Draft", "Pending Review", "Published", "Archived"];
  };

  export const fetchBadges = async () => {
    return [
      "POPULAR_PRODUCTS",
      "BEST_SELLERS",
      "FLASH_SALE",
      "MOST_POPULAR_PRODUCTS",
    ];
  };

  export const fetchAudiences = async () => {
    return [
      { label: "All", value: "All" },
      { label: "Men", value: "Men" },
      { label: "Women", value: "Women" },
      { label: "Kids", value: "Kids" },
    ];
  };
  export const uploadImageFile = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await axios.post(
        `${BASE_URL}/api/cloudinary/upload-image`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      return response.data; // Returns { success, url, publicId }
    } catch (error) {
      console.error("Upload API Error:", error);
      throw error;
    }
  };

  // ✅ 3. Delete Image
  export const deleteImageApi = async (publicId) => {
    try {
      const response = await axios.delete(
        `${BASE_URL}/api/cloudinary/delete-image`,
        {
          data: { publicId }, // Axios sends body in 'data' for DELETE requests
        },
      );
      return response.data;
    } catch (error) {
      console.error("Delete API Error:", error);
      throw error;
    }
  };

  // ==========================================
  // 👥 ADMIN USERS API (PAGINATED + CRUD)
  // ==========================================

  export const fetchAdminUsers = async (page = 1) => {
    const res = await axios.get(
      `${BASE_URL}/api/admin/users?page=${page}`
    );

    return {
      users: res.data.users || [],
      totalPages: res.data.totalPages || 1,
      totalUsers: res.data.totalUsers || 0,
      page: res.data.page || 1,
    };
  };
  
  export const fetchUserById = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/api/admin/users/${id}`);
    return res.data.user;
  } catch (error) {
    console.error("Error fetching user:", error.response?.data || error.message);
    throw error;
  }
};


  export const updateUserById = async (id, data) => {
    const res = await axios.put(
      `${BASE_URL}/api/admin/users/${id}`,
      data
    );
    return res.data.user;
  };

  export const deleteUserById = async (id) => {
    await axios.delete(`${BASE_URL}/api/admin/users/${id}`);
  };

  // ✅ Add this function to fetch a single product by ID for editing
  export const getProductById = async (id,Vid) => {
    try {
      const response = await axios.get(`${BASE_URL}/api/products/order?productId=${id}&productVID=${Vid}`);
      
      return response.data;
    } catch (error) {
      console.error(
        `Error fetching product ${id}:`,
        error.response?.data || error.message
      );
      throw error.response?.data || error.message;
    }
  };
  // ==========================================
  // 📊 ANALYTICS API
  // ==========================================
  // Fetch Overview (Total Revenue, Users, Trends)
  export const fetchAnalyticsOverview = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/api/analytics/overview`);
      return response.data;
    } catch (error) {
      console.error("API Error (Overview):", error);
      throw error;
    }
  };

  // Fetch Timeline (Graph Data)
  export const fetchAnalyticsTimeline = async (params) => {
    try {
      const response = await axios.get(`${BASE_URL}/api/analytics/timeline`, { params });
      return response.data;
    } catch (error) {
      console.error("API Error (Timeline):", error);
      throw error;
    }
  };
  // ==========================================
  // 📦 ADMIN ORDERS TABLE API
  // ==========================================

 export const fetchAdminOrders = async (page = 1) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/api/admin/orders?page=${page}`
    );

    return {
      data: response.data.data,           // orders array
      summary: response.data.summary,     // counts
      page: response.data.page,           // current page
      limit: response.data.limit,         // items per page (5)
      totalPages: response.data.totalPages,
      totalOrders: response.data.totalOrders,
    };
  } catch (error) {
    console.error(
      "Error fetching admin orders:",
      error.response?.data || error.message
    );
    throw error.response?.data || error.message;
  }
};


// ==========================================
// 🔄 ADMIN UPDATE ORDER STATUS
// ==========================================

export const updateOrderStatus = async (orderId, orderStatus) => {
  try {
    const response = await axios.put(
      `${BASE_URL}/api/admin/order/status`,
      {
        orderId,
        orderStatus,
      },
      getConfig(true) // admin header
    );

    return response.data;
  } catch (error) {
    console.error(
      "Error updating order status:",
      error.response?.data || error.message
    );
    throw error.response?.data || error.message;
  }
};
// ===============================
// CLAIM MANAGEMENT APIS
// ===============================

// 1. Fetch all claim requests for Admin
export const fetchAllClaims = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/claimApi/admin/claims`);
    return response.data; // Returns { success: true, data: [...] }
  } catch (error) {
    console.error("Error fetching claims:", error);
    throw error;
  }
};

// 2. Approve a claim
export const approveClaim = async (claimData) => {
  // claimData should be { purchaseId, PV_id, userId }
  try {
    const response = await axios.post(`${BASE_URL}/claimApi/admin/approve`, claimData);
    return response.data;
  } catch (error) {
    console.error("Error approving claim:", error);
    throw error;
  }
};

// 3. Reject a claim
export const rejectClaim = async (claimData) => {
  // claimData should be { purchaseId, PV_id, userId }
  try {
    const response = await axios.post(`${BASE_URL}/claimApi/admin/reject`, claimData);
    return response.data;
  } catch (error) {
    console.error("Error rejecting claim:", error);
    throw error;
  }
};

export const fetchAllReturns = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/returnApi/all`);
    return response.data; // Expected: { success: true, data: [...] }
  } catch (error) {
    console.error("Error fetching returns:", error);
    throw error;
  }
};

// 2. Approve a Return (Sending Transaction ID)
// Note: If your backend doesn't have an '/approve' route yet, 
// you may need to create one or use a general update route.
export const approveReturn = async (returnId, transectionId) => {
  try {
    const response = await axios.post(`${BASE_URL}/returnApi/approve`, {
      returnId,
      transectionId,
    });
    return response.data;
  } catch (error) {
    console.error("Error approving return:", error);
    throw error;
  }
};

// 3. Reject / Cancel a Return
export const rejectReturn = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/returnApi/cancel`, data);
    return response.data;
  } catch (error) {
    console.error("Error rejecting return:", error);
    throw error;
  }
};
export const BannerManagementAPI = async (action, data = {}) => {
  try {

    if (action === "get") {
      const res = await axios.get(`${BASE_URL}/api/banner/get-banners`);
      return res.data;
    }

    if (action === "add") {
      const res = await axios.post(`${BASE_URL}/api/banner/add-banner`, data);
      return res.data;
    }

    if (action === "delete") {
      const res = await axios.delete(`${BASE_URL}/api/banner/delete-banner/${data.id}`);
      return res.data;
    }

  } catch (error) {
    console.error("Banner API Error:", error);
    return { success: false, message: error.message };
  }
};
// export const Notificationsend = async (payload) => {
//   try {
//     console.log("Sending Notification Payload:", payload);

//     const res = await axios.post(`${BASE_URL}/api/send-notification`, payload, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     console.log("Notification API Response:", res.data);

//     return res.data;
//   } catch (error) {
//     console.error("Notification API Error:", error.response || error.message);

//     return {
//       success: false,
//       message: error.response?.data?.message || "Failed to send notification",
//     };
//   }
// };