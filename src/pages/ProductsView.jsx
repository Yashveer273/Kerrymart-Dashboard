// src/pages/ProductsView.jsx
import React, { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, Eye } from "lucide-react"; // Removed unused imports
import { getProductsAdmin, deleteProduct } from "../Api";
import { decryptResponse } from "../utils/responsedecryption";
import { useNavigate } from "react-router-dom";

const ProductsView = () => {
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH REAL PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProductsAdmin();
        const decrypted = decryptResponse(res.data);
        setProducts(decrypted.products || []);
      } catch (err) {
        console.error("Failed to fetch products", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ✅ HANDLE EDIT NAVIGATION
  const handleEdit = (product) => {
    // We pass { product: product } so the receiver can access location.state.product
    navigate(`/products/edit/${product._id}`, { state: { product } });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await deleteProduct(id);
      // remove from UI instantly
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete product");
    }
  };

  return (
    <div>
      <div className="products-header">
        <div>
          <h1 className="page-title">Product Management</h1>
          <p className="page-subtitle">Create, update, and manage inventory.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/products/create")}
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <p style={{ padding: "2rem" }}>Loading products...</p>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>View</th>
                <th>Price</th>
                <th>Status</th>
                <th>Stock</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>#{product._id}</td>
                  <td>
                    <strong>{product.name}</strong>
                  </td>
                  <td>{product.category}</td>
                  <td
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/products/preview/${product._id}`, { state: { product } })}
                  >
                    <Eye size={18} />
                  </td>
                  <td className="text-yellow">
                    ₹{product.variations?.[0]?.price?.sellingPrice ?? 0}
                  </td>
                  <td>{product.publishStatus}</td>
                  <td>{product.variations?.[0]?.stock ?? 0} units</td>
                  <td style={{ textAlign: "right" }}>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        justifyContent: "flex-end",
                      }}
                    >
                      <button
                        className="icon-btn"
                        onClick={() => handleEdit(product)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="icon-btn"
                        style={{ color: "var(--danger)" }}
                        onClick={() => handleDelete(product._id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    style={{ textAlign: "center", padding: "2rem" }}
                  >
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProductsView;