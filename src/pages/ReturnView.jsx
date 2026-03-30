import React, { useState, useEffect } from "react";
import {
  RotateCcw,
  CheckCircle,
  Clock,
  XCircle,
  Copy,
  Check,
  CreditCard,
  X,
  Send,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { fetchAllReturns, approveReturn, rejectReturn } from "../Api"; // Assuming these exist
import "./ReturnView.css";

const ReturnView = () => {
  // --- STATE ---
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true); // Added loading state
  const [copiedId, setCopiedId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modal States
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [txnIdInput, setTxnIdInput] = useState("");

  // --- LIVE DATA LOAD ---
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetchAllReturns();
      if (res?.success) {
        setReturns(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch returns", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // --- HELPERS ---
  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(""), 2000);
  };

  const getStatusStyle = (status) => {
    const s = status?.toLowerCase();
    if (s === "approved" || s === "returnapplyed") return { color: "#10b981", bg: "rgba(16, 185, 129, 0.1)", icon: <CheckCircle size={14} /> };
    if (s === "rejected" || s === "cancelled") return { color: "#f43f5e", bg: "rgba(244, 63, 94, 0.1)", icon: <XCircle size={14} /> };
    return { color: "#fbbf24", bg: "rgba(251, 191, 36, 0.1)", icon: <Clock size={14} /> };
  };

 // --- ACTIONS ---
  const handleReject = async (item) => {
    if (window.confirm("Are you sure you want to REJECT this return request?")) {
      try {
        // We pass the required IDs for the backend to revert the user status
        // and delete the return record.
        const res = await rejectReturn({
          userId: item.userId,
          orderId: item.purchaseId, // Matches backend 'orderId'
          pvId: item.PV_id
        });

        if (res.success) {
          alert("Return Request Rejected & Reverted ❌");
          loadData(); // Refresh the list
        }
      } catch (err) {
        console.error(err);
        alert("Error rejecting return");
      }
    }
  };
  const openApproveModal = (item) => {
    setSelectedReturn(item);
    setTxnIdInput("");
    setShowApproveModal(true);
  };
  const submitApproval = async () => {
    if (!txnIdInput.trim()) return alert("Please enter Transaction ID");

    try {
      // Fix: Pass two separate arguments to match your Api.js: 
      // export const approveReturn = async (returnId, transectionId) => ...
      const res = await approveReturn(
        selectedReturn._id, 
        txnIdInput
      );

      if (res.success) {
        setShowApproveModal(false);
        alert(`Return Approved ✅`);
        loadData(); // Refresh list from server
      }
    } catch (err) {
      console.error("Approve Error:", err);
      alert("Error approving return. Check console for details.");
    }
  };

  // --- PAGINATION ---
  const currentItems = returns.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(returns.length / itemsPerPage);

  if (loading) return <div className="loading-state">Loading Returns Registry...</div>;

  return (
    <div className="returns-view-wrapper">
      <div className="returns-header">
        <div>
          <h1 className="page-title">Returns Registry</h1>
          <p className="page-subtitle">Track customer return requests, variation IDs, and refund transactions</p>
        </div>
      </div>

      <div className="table-container shadow-xl">
        <div className="table-scroll-area">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product Details</th>
                <th>Variation ID</th>
                <th>Customer ID</th>
                <th>Purchase ID</th>
                <th>Status & Resolution</th>
                <th>Action</th>
                <th className="text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item) => {
                const status = item.returnStatus?.toLowerCase();
                const style = getStatusStyle(status);
                const isPending = status === "pending";

                return (
                  <tr key={item._id}>
                    <td>
                      <div className="product-cell">
                        <img src={item.productImage} className="prod-img-sm" alt="" />
                        <div className="prod-info">
                          <span className="prod-name">{item.productName}</span>
                          <span className="reason-tag"><AlertCircle size={10}/> {item.reason}</span>
                        </div>
                      </div>
                    </td>
                    
                    {/* FIXED: Mapped to correct Schema Keys */}
                    <td><IdBadge label="VID" id={item.PV_id} onCopy={handleCopy} copiedId={copiedId} /></td>
                    <td><IdBadge label="USR" id={item.userId} onCopy={handleCopy} copiedId={copiedId} /></td>
                    <td><IdBadge label="PUR" id={item.purchaseId} onCopy={handleCopy} copiedId={copiedId} /></td>
                    
                    <td>
                      <div className="resolution-cell">
                        <span className="status-badge" style={{ color: style.color, backgroundColor: style.bg }}>
                          {style.icon} {item.returnStatus}
                        </span>
                        {/* FIXED: Mapped to returnTransactionId from schema */}
                        {item.returnTransactionId && (
                          <div className="resolution-data">
                            <span className="txn-display"><CreditCard size={11} /> {item.returnTransactionId}</span>
                            <span className="date-display"><Calendar size={11} /> Updated: {new Date(item.updatedAt).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    <td>
                      {isPending ? (
                        <div className="action-btns-row">
                          <button className="btn-approve-lg" onClick={() => openApproveModal(item)}>Approve</button>
                          <button className="btn-reject-lg" onClick={() => handleReject(item)}>Reject</button>
                        </div>
                      ) : (
                        <span className="processed-tag">Completed</span>
                      )}
                    </td>

                    <td className="text-right font-bold text-yellow">
                      ₹{(item.price * item.qty).toLocaleString()}
                      <div className="qty-sub">({item.qty} units)</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {returns.length > itemsPerPage && (
          <div className="pagination-wrapper">
            <button className="pagi-btn" onClick={() => setCurrentPage(prev => prev - 1)} disabled={currentPage === 1}>Previous</button>
            <span className="pagi-info">Page {currentPage} of {totalPages}</span>
            <button className="pagi-btn" onClick={() => setCurrentPage(prev => prev + 1)} disabled={currentPage === totalPages}>Next</button>
          </div>
        )}
      </div>

      {showApproveModal && (
        <div className="modal-overlay" onClick={() => setShowApproveModal(false)}>
          <div className="approve-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="header-title-group">
                <CheckCircle size={20} className="text-emerald" />
                <h3>Refund Approval</h3>
              </div>
              <X size={20} className="close-icon" onClick={() => setShowApproveModal(false)} />
            </div>
            <div className="modal-body">
              <p className="modal-description">Enter the <b>Transaction ID</b> for: <span className="product-highlight">{selectedReturn?.productName}</span></p>
              <div className="input-wrapper">
                <CreditCard size={18} className="input-icon" />
                <input type="text" className="txn-input" placeholder="Ex: TXN_7721..." value={txnIdInput} onChange={(e) => setTxnIdInput(e.target.value)} autoFocus />
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowApproveModal(false)}>Cancel</button>
              <button className="confirm-btn" onClick={submitApproval}><Send size={16} /> Confirm & Approve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const IdBadge = ({ label, id, onCopy, copiedId }) => {
  const truncated = id ? `${id.toString().substring(0, 8)}...` : "N/A";
  return (
    <div className="id-badge-wrapper">
      <small className="id-label">{label}:</small>
      <span className="id-text" title={id}>{truncated}</span>
      <button onClick={() => onCopy(id)} className="copy-btn">
        {copiedId === id ? <Check size={11} color="#10b981" /> : <Copy size={11} />}
      </button>
    </div>
  );
};

export default ReturnView;