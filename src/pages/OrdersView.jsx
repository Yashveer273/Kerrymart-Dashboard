// src/pages/OrdersView.jsx
import React, { useEffect, useState } from "react";
import { Eye, X } from "lucide-react";
import {
  fetchAdminOrders,
  fetchUserById,
  getProductById,
  updateOrderStatus,
} from "../Api"; // Adjust the import path as needed
import { useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge"; // Assuming you have this, otherwise remove
import "./OrdersView.css";

const OrdersView = () => {
  const navigate = useNavigate();
  const [selectedUser, setSelectedUser] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [userLoading, setUserLoading] = useState(false);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const handleStatusChange = async (orderId, newStatus) => {
  try {
    await updateOrderStatus(orderId, newStatus);

    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.orderId === orderId
          ? { ...order, orderStatus: newStatus }
          : order
      )
    );

    alert("Status updated successfully!");
  } catch (err) {
    console.error("Failed to update status", err);
    alert("Error updating status");
  }
};

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetchAdminOrders();
        setOrders(res.data || []);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div>
      <div className="products-header">
        <div>
          <h1 className="page-title">Orders Management</h1>
        </div>
      </div>

      {loading ? (
        <p style={{ padding: "2rem" }}>Loading products...</p>
      ) : (
        <div className="table-container orders-table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Username</th>
                <th>Phone number</th>
                <th>View Details</th>
                <th>Order ID</th>
                <th>Shipping Status</th>
                <th>Payment Status</th>
                <th>Payment Type</th>
                <th className="header-actions">Order Status</th>
                <th>Shipping Google Address</th>
                <th>Shipping Manual Address</th>
                <th>Order Placed</th>
                <th>Delivered On</th>
                <th>Types Of Product </th>
                <th>Total Quantity</th>
                <th>Refund Applicable</th>
                <th>Refund Applied</th>
                <th>Refund Status</th>
                <th>Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td
                    onClick={async () => {
                      try {
                        setUserLoading(true);
                        const user = await fetchUserById(order.userId);
                        setSelectedUser({
                          orderSnapshot: order, // keep old data
                          user, // live DB data
                        });
                      } catch (e) {
                        console.error(e);
                      } finally {
                        setUserLoading(false);
                      }
                    }}
                    style={{
                      cursor: "pointer",
                      color: "#fbbf24",
                      textDecoration: "underline",
                      fontWeight: "bold",
                    }}
                  >
                    {order.userId}
                  </td>

                  <td>{order.shippingUsername}</td>
                  <td>{order.shippingPhone}</td>
                  <td
                    onClick={() => setSelectedOrder(order)}
                    style={{ cursor: "pointer", color: "#facc15" }}
                  >
                    <Eye size={18} />
                  </td>
                  <td>#{order.orderId}</td>
                  <td>{order.shippingStatus}</td>
                  <td>{order.paymentType}</td>
                  <td>{order.paymentStatus}</td>
                  <td className="header-actions">
                    <select
                      // If orderStatus is missing/null, it defaults to "Pending"
                      value={order.orderStatus || "Pending"}
                      onChange={(e) =>
                        handleStatusChange(order.orderId , e.target.value)
                      }
                      className="status-select-dropdown"
                      style={{
                        backgroundColor: "#1e293b",
                        color: "#facc15",
                        border: "1px solid #334155",
                        borderRadius: "6px",
                        padding: "5px 10px",
                        fontSize: "13px",
                        cursor: "pointer",
                        outline: "none",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="Returned">Returned</option>
                    </select>

                    {/* Visual feedback is still helpful */}
                    <div style={{ marginTop: "8px" }}>
                      <StatusBadge status={order.orderStatus || "Pending"} />
                    </div>
                  </td>
                  <td>{order.shippingGoogaleAddress}</td>
                  <td>{order.shippingManualAddress}</td>
                  <td>{new Date(order.orderPlacedOn).toLocaleDateString()}</td>
                  <td>
                    {order.deliveredOn
                      ? new Date(order.deliveredOn).toLocaleDateString()
                      : "-"}
                  </td>
                  {/* Eye Icon opens Modal */}

                  <td
                    className="cell-clickable"
                    onClick={() =>
                      navigate(`/orders/preview/${order._id}`, {
                        state: { order },
                      })
                    }
                  >
                    {order.numberOfProductTypes}
                  </td>
                  <td>{order.totalQuantity}</td>
                  <td>{order.refundApplicable ? "Yes" : "No"}</td>
                  <td>{order.refundApplied ? "Yes" : "No"}</td>
                  <td>{order.refundStatus}</td>

                  <td className="text-yellow">₹{order.totalAmount}</td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="15" className="empty-state-cell">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ✅ POPUP MODAL */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Order Items</h2>
              <button
                className="close-btn"
                onClick={() => setSelectedOrder(null)}
              >
                <X size={24} />
              </button>
            </div>

            {/* ✅ SUB TABLE MATCHING ROOT UI */}
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product ID</th>
                    <th>Product V-ID</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Size</th>
                    <th>Quantity</th>
                    <th>MRP</th>
                    <th>Discount(%)</th>
                    <th>Selling Price</th>
                    <th>Price Breakdown</th>
                    <th>TrackingID</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.products.map((item, index) => (
                    <tr key={index}>
                      {/* Column 1: Product Name & ID */}
                      <td>{item.productId}</td>
                      <td
                        style={{ cursor: "pointer", color: "#fbbf24" }}
                        onClick={() => {
                          const a = async () => {
                            const res = await getProductById(
                              item.productId,
                              item.productVID,
                            );
                            console.log(
                              item.productId,
                              "=========================",
                            );
                            if (res.success === false) {
                              alert("Product data not found");
                              return;
                            }
                            navigate(`/order/preview/${item.productId}`, {
                              state: {
                                product: res.data,
                                priceBreakdown: item.priceBreakdown,
                              },
                            });
                          };
                          a();
                        }}
                      >
                        {item.productVID}
                      </td>
                      <td>{item.productName}</td>
                      <td>{item.category}</td>
                      <td>{item.size}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.mrp}</td>
                      <td>{item.discountPercent}%</td>
                      <td>₹{item.priceBreakdown?.sellingPrice}</td>

                      <td>
                        <strong className="text-yellow">
                          ₹{item.priceBreakdown?.sellingPrice * item.quantity}
                        </strong>
                      </td>

                      <td>{item.trackingId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {/* ✅ USER DATA POPUP */}
      {selectedUser && (
        <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "500px" }} // Increased slightly for table comfort
          >
            <div className="modal-header">
              <h2 className="modal-title">Customer Registry Profile</h2>
              <button
                className="close-btn"
                onClick={() => setSelectedUser(null)}
              >
                <X size={24} />
              </button>
            </div>

            <div className="table-container" style={{ padding: "10px" }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th
                      colSpan="2"
                      style={{
                        color: "#fbbf24",
                        fontSize: "10px",
                        letterSpacing: "1px",
                      }}
                    >
                      LIVE ACCOUNT DATA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td
                      style={{
                        color: "#64748b",
                        fontWeight: "bold",
                        width: "40%",
                      }}
                    >
                      User ID
                    </td>
                    <td style={{ fontFamily: "monospace", fontSize: "12px" }}>
                      {selectedUser.user._id}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "#64748b", fontWeight: "bold" }}>
                      Current Username
                    </td>
                    <td>{selectedUser.user.username}</td>
                  </tr>
                  <tr>
                    <td style={{ color: "#64748b", fontWeight: "bold" }}>
                      Email Address
                    </td>
                    <td>{selectedUser.user.email || "N/A"}</td>
                  </tr>
                  <tr>
                    <td style={{ color: "#64748b", fontWeight: "bold" }}>
                      Verified Phone
                    </td>
                    <td>{selectedUser.user.phone || "N/A"}</td>
                  </tr>
                </tbody>
              </table>

              <div style={{ margin: "20px 0 10px 0" }}></div>

              <table className="data-table">
                <thead>
                  <tr>
                    <th
                      colSpan="2"
                      style={{
                        color: "#94a3b8",
                        fontSize: "10px",
                        letterSpacing: "1px",
                      }}
                    >
                      HISTORICAL ORDER SNAPSHOT
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ backgroundColor: "rgba(30, 41, 59, 0.3)" }}>
                    <td
                      style={{
                        color: "#64748b",
                        fontWeight: "bold",
                        width: "40%",
                      }}
                    >
                      Snapshot Name
                    </td>
                    <td>{selectedUser.orderSnapshot.shippingUsername}</td>
                  </tr>
                  <tr style={{ backgroundColor: "rgba(30, 41, 59, 0.3)" }}>
                    <td style={{ color: "#64748b", fontWeight: "bold" }}>
                      Snapshot Phone
                    </td>
                    <td>{selectedUser.orderSnapshot.shippingPhone}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersView;
