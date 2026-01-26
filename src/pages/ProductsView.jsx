// src/pages/ProductsView.jsx
import React, { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, Save, Eye } from "lucide-react";
import { getProducts, deleteProduct } from "../Api";
import { decryptResponse } from "../utils/responsedecryption";
import { useNavigate } from "react-router-dom";
const ProductsView = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const [currentProduct, setCurrentProduct] = useState({
    id: null,
    name: "",
    price: "",
    category: "",
    stock: "",
  });

  // ✅ FETCH REAL PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduct({ ...currentProduct, [name]: value });
  };

  const handleEdit = (product) => {
    setCurrentProduct({
      id: product._id,
      name: product.name,
      price: product.variations?.[0]?.price?.sellingPrice || "",
      category: product.category,
      stock: product.variations?.[0]?.stock || 0,
    });
    setIsEditing(true);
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

  const handleSave = (e) => {
    e.preventDefault();
    setProducts(
      products.map((p) =>
        p._id === currentProduct.id ? { ...p, name: currentProduct.name } : p,
      ),
    );
    setIsEditing(false);
  };

  return (
    <div>
      <div className="products-header">
        <div>
          <h1 className="page-title">Product Management</h1>
          <p className="page-subtitle">Create, update, and manage inventory.</p>
        </div>
        {!isEditing && (
          <button
            className="btn btn-primary"
            onClick={() => navigate("/products/create")}
          >
            <Plus size={16} /> Add Product
          </button>
        )}
      </div>

      {loading ? (
        <p style={{ padding: "2rem" }}>Loading products...</p>
      ) : isEditing ? (
        <div className="form-card">
          <h2 style={{ marginBottom: "1.5rem" }}>Edit Product (Quick View)</h2>
          <form onSubmit={handleSave}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={currentProduct.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  name="price"
                  value={currentProduct.price}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  name="category"
                  value={currentProduct.category}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stock Level</label>
                <input
                  type="number"
                  name="stock"
                  value={currentProduct.stock}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Save size={16} /> Update Product
              </button>
            </div>
          </form>
        </div>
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
                <th>Stock</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>#{product._id.slice(-6)}</td>
                  <td>
                    <strong>{product.name}</strong>
                  </td>
                  <td>{product.category}</td>
                  <td
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/products/preview/${product._id}`,{ state: { product } } )}
                  >
                    <Eye />
                  </td>
                  <td className="text-yellow">
                    ₹{product.variations?.[0]?.price?.sellingPrice ?? 0}
                  </td>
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
                    colSpan="6"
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
