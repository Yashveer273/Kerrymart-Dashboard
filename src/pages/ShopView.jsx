// src/pages/ShopView.jsx
import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';

// Mock Data for Shop
const SHOP_PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 129.99, icon: '🎧' },
  { id: 2, name: 'Mechanical Keyboard', price: 89.50, icon: '⌨️' },
  { id: 3, name: 'Smart Watch', price: 249.00, icon: '⌚' },
  { id: 4, name: 'USB-C Hub', price: 45.00, icon: '🔌' },
  { id: 5, name: 'Gaming Mouse', price: 59.99, icon: '🖱️' },
  { id: 6, name: 'Monitor 4K', price: 399.00, icon: '🖥️' },
];

const ShopView = () => {
  const [cart, setCart] = useState([]);

  // Add item to cart
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Update Quantity
  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`Order placed successfully! Total: $${total.toFixed(2)}`);
    setCart([]);
  };

  return (
    <div className="shop-layout">
      {/* Product Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <h1 className="page-title" style={{ marginBottom: '1rem' }}>Shop Products</h1>
        <div className="product-grid custom-scrollbar">
          {SHOP_PRODUCTS.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-placeholder">{product.icon}</div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{product.name}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
              <button 
                className="btn btn-secondary" 
                style={{ marginTop: 'auto', width: '100%', justifyContent: 'center' }}
                onClick={() => addToCart(product)}
              >
                <Plus size={16} /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Panel */}
      <div className="cart-panel">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShoppingCart /> Current Order
        </h2>
        
        <div className="cart-items custom-scrollbar">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
              Cart is empty
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 500 }}>{item.name}</p>
                  <p className="text-yellow" style={{ fontSize: '0.85rem' }}>${item.price}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button className="icon-btn" onClick={() => updateQty(item.id, -1)}><Minus size={14} /></button>
                  <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                  <button className="icon-btn" onClick={() => updateQty(item.id, 1)}><Plus size={14} /></button>
                  <button className="icon-btn" style={{ color: 'var(--danger)', marginLeft: '0.5rem' }} onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span className="text-yellow">${total.toFixed(2)}</span>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopView;