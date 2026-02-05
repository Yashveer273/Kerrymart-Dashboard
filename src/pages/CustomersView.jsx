import React, { useEffect, useState } from "react";
import "./CustomersView.css";
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Mail,
  Phone,
  Users,
  X,
  Save,
  Trash2,
  Edit2,
  MapPin,
  Globe,
} from "lucide-react";
import { fetchAdminUsers, updateUserById, deleteUserById } from "../Api";

const CustomersView = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  // ✅ FIX: Start loading as TRUE to avoid error
  const [loading, setLoading] = useState(true);

  const [menuUserId, setMenuUserId] = useState(null);
  const [editUser, setEditUser] = useState(null);

  // ================= FETCH USERS =================
  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      // Note: We don't set loading(true) here to avoid the sync-state error
      try {
        const res = await fetchAdminUsers(page);

        if (mounted) {
          // Handle response structure safely
          const userList = Array.isArray(res) ? res : res.users || [];
          const total = res.totalPages || 1;
          const count = res.totalUsers || userList.length;

          setUsers(userList);
          setTotalPages(total);
          setTotalUsers(count);
        }
      } catch (error) {
        console.error("Failed to fetch users", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, [page]);

  // ================= DELETE USER =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;
    try {
      await deleteUserById(id);
      setUsers((prev) => prev.filter((u) => u._id !== id));
      setTotalUsers((prev) => prev - 1);
      setMenuUserId(null);
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  // ================= SAVE EDIT =================
  const handleSaveEdit = async () => {
    if (!editUser) return;
    try {
      const updated = await updateUserById(editUser._id, editUser);
      setUsers((prev) =>
        prev.map((u) => (u._id === updated._id ? updated : u)),
      );
      setEditUser(null);
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  return (
    <div className="customers-container">
      {/* HEADER */}
      {/* 🟢 HEADER */}
      <div className="page-header">
        <h1 className="page-title">
          Customers
          {/* 👇 The Pill Badge */}
          <span className="user-count-pill">
            <Users size={16} />
            {totalUsers}
          </span>
        </h1>
      </div>

      {/* TABLE */}
      <div className="card table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {/* 👇 SEPARATE COLUMNS AS REQUESTED */}
              <th style={{ width: "60px" }}>Profile</th>
              <th>Name & ID</th>
              <th>Contact</th>
              <th>Referral</th>
              <th>IP</th>
              <th>Address</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="loading-cell">
                  Loading...
                </td>
              </tr>
            ) : users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  {/* 1st Column: Profile (Avatar Only) */}
                  <td style={{ verticalAlign: "middle" }}>
                    <div className="avatar-circle">
                      {user.username
                        ? user.username.charAt(0).toUpperCase()
                        : "U"}
                    </div>
                  </td>

                  {/* 2nd Column: Name AND Object ID */}
                  <td style={{ verticalAlign: "middle" }}>
                    <div className="user-name-bold">
                      {user.username || "Unknown"}
                    </div>
                    {/* SHOW COMPLETE OBJECT ID */}
                    <div className="user-id-full">{user._id}</div>
                  </td>

                  {/* Contact */}
                  <td>
                    <div className="contact-row">
                      <Mail size={12} /> {user.email}
                    </div>
                    <div className="contact-row">
                      <Phone size={12} /> {user.phone || "-"}
                    </div>
                  </td>

                  {/* Referral */}
                  <td>
                    <span className="mono-text">
                      {user.referralCode || "-"}
                    </span>
                  </td>

                  {/* IP/Loc */}
                  <td>
                    <div className="contact-row">
                      <Globe size={12} /> {user.ipAddress || "-"}
                    </div>
                  </td>
                  <td>
                    {user.savedAddresses?.map((addr, i) => (
                      <div key={i} className="contact-row">
                        <MapPin size={12} />
                        {addr.addressLine1}, {addr.city}
                      </div>
                    ))}
                  </td>

                  {/* ACTIONS */}
                  <td style={{ textAlign: "right", position: "relative" }}>
                    <button
                      className="action-btn-ghost"
                      onClick={() =>
                        setMenuUserId(menuUserId === user._id ? null : user._id)
                      }
                    >
                      <MoreHorizontal size={18} />
                    </button>

                    {menuUserId === user._id && (
                      <>
                        <div
                          className="menu-backdrop"
                          onClick={() => setMenuUserId(null)}
                        />
                        <div className="action-menu">
                          <button
                            onClick={() => {
                              setEditUser(user);
                              setMenuUserId(null);
                            }}
                          >
                            <Edit2 size={14} /> Edit
                          </button>
                          <button
                            className="text-danger"
                            onClick={() => handleDelete(user._id)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="loading-cell">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        {!loading && (
          <div className="pagination-container">
            <span className="page-info">
              Page {page} of {totalPages}
            </span>
            <div className="pagination-controls">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {editUser && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit User</h3>
              <button className="close-btn" onClick={() => setEditUser(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              {/* Read Only ID */}
              <div className="form-group">
                <label>Object ID</label>
                <input
                  className="modal-input"
                  value={editUser._id}
                  disabled
                  style={{ opacity: 0.5 }}
                />
              </div>
              <div className="form-group">
                <label>Username</label>
                <input
                  className="modal-input"
                  value={editUser.username}
                  onChange={(e) =>
                    setEditUser({ ...editUser, username: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  className="modal-input"
                  value={editUser.email}
                  onChange={(e) =>
                    setEditUser({ ...editUser, email: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  className="modal-input"
                  value={editUser.phone || ""}
                  onChange={(e) =>
                    setEditUser({ ...editUser, phone: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setEditUser(null)}>
                Cancel
              </button>
              <button className="btn-save" onClick={handleSaveEdit}>
                <Save size={16} /> Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomersView;
