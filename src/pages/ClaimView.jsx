import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Copy,
  Check,
  User,
  Package,
  Hash,
  X,
  Send,
  Calendar,
  CreditCard,
  Tag,
} from "lucide-react";
import { fetchAllClaims, approveClaim, rejectClaim } from "../Api";
import "./ClaimView.css";

const ClaimView = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  // Modal States
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [txnIdInput, setTxnIdInput] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetchAllClaims();
      if (res?.success) {
        setClaims(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch claims", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentClaims = claims.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(claims.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(""), 2000);
  };

  const handleReject = async (claim) => {
    if (window.confirm("Are you sure you want to REJECT this claim?")) {
      try {
        const res = await rejectClaim({
          purchaseId: claim.purchaseId,
          PV_id: claim.PV_id,
          userId: claim.userId,
        });
        if (res.success) {
          alert("Rejected ❌");
          loadData();
        }
      } catch (err) {
        alert("Error rejecting claim");
      }
    }
  };

  const openApproveModal = (claim) => {
    setSelectedClaim(claim);
    setTxnIdInput("");
    setShowApproveModal(true);
  };

  const submitApproval = async () => {
    if (!txnIdInput.trim()) return alert("Please enter Transaction ID");
    try {
      const res = await approveClaim({
        purchaseId: selectedClaim.purchaseId,
        PV_id: selectedClaim.PV_id,
        userId: selectedClaim.userId,
        transectionId: txnIdInput,
      });
      if (res.success) {
        alert("Approved ✅");
        setShowApproveModal(false);
        loadData();
      }
    } catch (err) {
      alert("Error approving claim.");
    }
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return {
          color: "#10b981",
          bg: "rgba(16, 185, 129, 0.1)",
          icon: <CheckCircle size={14} />,
        };
      case "rejected":
        return {
          color: "#f43f5e",
          bg: "rgba(244, 63, 94, 0.1)",
          icon: <XCircle size={14} />,
        };
      default:
        return {
          color: "#fbbf24",
          bg: "rgba(251, 191, 36, 0.1)",
          icon: <Clock size={14} />,
        };
    }
  };

  if (loading)
    return <div className="loading-state">Loading Claims Registry...</div>;

  return (
    <div className="claims-container">
      <div className="claims-header">
        <div>
          <h1 className="page-title">Claim Records Registry</h1>
          <p className="page-subtitle">
            Manage product warranty and refund requests
          </p>
        </div>
      </div>

      <div className="table-container shadow-xl">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>Product ID</th>
              <th>Product Variation ID</th>
              <th>Customer</th>
              <th>Purchase</th>
              <th>Status & Resolution</th>
              <th>Action</th>
              <th className="text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((claim) => {
              const status = claim.claimStatus?.toLowerCase();
              const style = getStatusStyle(status);

              return (
                <tr key={claim._id}>
                  {/* Column 1: Product Image & Name */}
                  <td>
                    <div className="product-cell">
                      <img
                        src={claim.productImage}
                        alt=""
                        className="prod-img-sm"
                      />
                      <div className="prod-info">
                        <span className="prod-name">{claim.productName}</span>
                      </div>
                    </div>
                  </td>

                  {/* Column 2: Product ID & PV ID */}
                  <td>
                    <div className="id-group">
                      <IdBadge
                        label="PID"
                        id={claim.productId || claim._id}
                        onCopy={handleCopy}
                        copiedId={copiedId}
                      />
                    </div>
                  </td>
                  <td>
                    <div className="id-group">
                      <IdBadge
                        label="VID"
                        id={claim.PV_id}
                        onCopy={handleCopy}
                        copiedId={copiedId}
                      />
                    </div>
                  </td>

                  {/* Column 3: Customer & Purchase IDs */}
                  <td>
                    <div className="id-group">
                      <IdBadge
                        label="USR"
                        id={claim.userId}
                        onCopy={handleCopy}
                        copiedId={copiedId}
                      />
                    </div>
                  </td>
                  <td>
                    <div className="id-group">
                      <IdBadge
                        label="PUR"
                        id={claim.purchaseId}
                        onCopy={handleCopy}
                        copiedId={copiedId}
                      />
                    </div>
                  </td>

                  {/* Column 4: Status & Resolution Data */}
                  <td>
                    <div className="resolution-cell">
                      <span
                        className="claim-status-badge"
                        style={{
                          color: style.color,
                          backgroundColor: style.bg,
                        }}
                      >
                        {style.icon} {claim.claimStatus}
                      </span>

                      {status === "approved" && (
                        <div className="resolution-data">
                          <span className="txn-display">
                            <CreditCard size={11} />
                            {/* Logic: Try 'transectionId', then 'transactionId', then show 'No ID' */}
                            {claim.transectionId ||
                              claim.transactionId ||
                              "ID Not Found"}
                          </span>
                          <span className="date-display">
                            <Calendar size={11} />
                            Approved:{" "}
                            {claim.claimedAt
                              ? new Date(claim.claimedAt).toLocaleDateString()
                              : "Pending Date"}
                          </span>
                        </div>
                      )}

                      {status === "rejected" && (
                        <div className="resolution-data">
                          <span className="date-display text-red">
                            <Calendar size={11} /> Rejected:{" "}
                            {new Date(claim.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Column 5: Actions */}
                  <td>
                    {status === "pending" ? (
                      <div className="action-btns-row">
                        <button
                          className="btn-approve-lg"
                          onClick={() => openApproveModal(claim)}
                        >
                          Approve
                        </button>
                        <button
                          className="btn-reject-lg"
                          onClick={() => handleReject(claim)}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="processed-tag">Completed</span>
                    )}
                  </td>

                  {/* Column 6: Price */}
                  <td className="text-right font-bold text-yellow">
                    ₹{claim.price?.toLocaleString()}
                    <div className="qty-sub">({claim.qty} unit)</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
        {/* --- PAGINATION NAVIGATION --- */}
        {claims.length > itemsPerPage && (
          <div className="pagination-wrapper">
            <button
              className="pagi-btn"
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <div className="page-numbers">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`page-num ${currentPage === i + 1 ? "active" : ""}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              className="pagi-btn"
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}

      {/* --- APPROVAL MODAL --- */}
      {showApproveModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowApproveModal(false)}
        >
          <div
            className="approve-modal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="header-title-group">
                <CheckCircle size={20} className="text-emerald" />
                <h3>Confirm Refund Approval</h3>
              </div>
              <X
                size={20}
                className="close-icon"
                onClick={() => setShowApproveModal(false)}
              />
            </div>

            <div className="modal-body">
              <p className="modal-description">
                Please provide the official <b>Transaction ID</b> for:
                <span className="product-highlight">
                  {selectedClaim?.productName}
                </span>
              </p>

              <div className="input-wrapper">
                <CreditCard size={18} className="input-icon" />
                <input
                  type="text"
                  className="txn-input"
                  placeholder="Ex: TXN_88210044..."
                  value={txnIdInput}
                  onChange={(e) => setTxnIdInput(e.target.value)}
                  autoFocus
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="cancel-btn"
                onClick={() => setShowApproveModal(false)}
              >
                Cancel
              </button>
              <button className="confirm-btn" onClick={submitApproval}>
                <Send size={16} /> Confirm & Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Internal Component for small ID badges with copy logic
const IdBadge = ({ label, id, onCopy, copiedId }) => {
  const truncated = id ? `${id.substring(0, 6)}...` : "N/A";
  return (
    <div className="id-badge-wrapper">
      <small className="id-label">{label}:</small>
      <span className="id-text">{truncated}</span>
      <button onClick={() => onCopy(id)} className="copy-btn">
        {copiedId === id ? (
          <Check size={11} color="#10b981" />
        ) : (
          <Copy size={11} />
        )}
      </button>
    </div>
  );
};

export default ClaimView;
