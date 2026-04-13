import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  collection,
  doc,
  updateDoc,
  query,
  orderBy,
  getCountFromServer,
  limit,
  startAfter,
  getDocs,
} from "firebase/firestore";
import { firestore } from "../firebaseconfig";
import { 
  Search, 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  Phone, 
  User, 
  X, 
  Clock,
  Inbox,
  Filter
} from "lucide-react";
import "./TicketDashboard.css";

const TicketDetailsModal = ({ ticket, onClose, onUpdateStatus }) => {
  if (!ticket) return null;

  return createPortal(
    <div className="ticket-modal-overlay">
      <div className="ticket-modal-card">
        <div className="modal-header">
          <h2 className="modal-title">
            <MessageSquare size={20} className="text-indigo-400" /> Ticket Details
          </h2>
          <button onClick={onClose} className="modal-close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-item">
            <p className="detail-label">Customer</p>
            <p className="detail-value text-white font-bold"><User size={14}/> {ticket.name}</p>
          </div>

          <div className="detail-item">
            <p className="detail-label">Contact</p>
            <p className="detail-value text-indigo-400 font-mono"><Phone size={14}/> {ticket.phone}</p>
          </div>

          <div className="detail-item">
            <p className="detail-label">Request Message</p>
            <p className="detail-text">{ticket.message}</p>
          </div>
        </div>

        <div className="modal-footer">
          <label className="input-label">Update Status</label>
          <select
            value={ticket.status || "New"}
            onChange={(e) => onUpdateStatus(ticket.id, e.target.value)}
            className="registry-select"
          >
            <option value="New">New Request</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Mark as Resolved</option>
          </select>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default function TicketDashboard() {
  const pageSize = 6;
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [pageCursors, setPageCursors] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");

useEffect(() => {
  const collRef = collection(firestore, "MyEcomApp");
  
  // Create a real-time query
  const q = query(
    collRef, 
    orderBy("data.createdAt", "desc"), 
    limit(pageSize)
  );

  // onSnapshot keeps a constant connection open
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const docs = snapshot.docs.map((docSnap) => {
      const docData = docSnap.data().data || {};
      const createdAt = docData.createdAt?.toDate 
        ? docData.createdAt.toDate() 
        : new Date(docData.createdAt);
        
      return { id: docSnap.id, ...docData, createdAt };
    });

    setTickets(docs);
    setLoading(false);
  }, (error) => {
    console.error("Firestore Error:", error);
  });

  // Clean up the listener when the component closes
  return () => unsubscribe();
}, []);

  const fetchPage = async (pageNumber) => {
    setLoading(true);
    let q;
    const collRef = collection(firestore, "homeCleaningTicket");

    if (pageNumber === 1) {
      q = query(collRef, orderBy("data.createdAt", "desc"), limit(pageSize));
    } else {
      q = query(collRef, orderBy("data.createdAt", "desc"), startAfter(pageCursors[pageNumber - 2]), limit(pageSize));
    }

    const snapshot = await getDocs(q);
    const docs = snapshot.docs.map((docSnap) => {
      const docData = docSnap.data().data || {};
      const createdAt = docData.createdAt?.toDate ? docData.createdAt.toDate() : new Date(docData.createdAt);
      return { id: docSnap.id, ...docData, createdAt };
    });

    setTickets(docs);
    const newCursors = [...pageCursors];
    newCursors[pageNumber - 1] = snapshot.docs[snapshot.docs.length - 1];
    setPageCursors(newCursors);
    setCurrentPage(pageNumber);
    setLoading(false);
  };

  const updateTicketStatus = async (id, newStatus) => {
    await updateDoc(doc(firestore, "homeCleaningTicket", id), { "data.status": newStatus });
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
    setSelectedTicket(null);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "New": return "status-new";
      case "In Progress": return "status-progress";
      case "Closed": return "status-closed";
      default: return "status-default";
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchSearch = ticket.name?.toLowerCase().includes(searchTerm.toLowerCase()) || ticket.phone?.toLowerCase().includes(searchTerm.toLowerCase());
    const ticketDate = ticket.createdAt ? ticket.createdAt.toISOString().slice(0, 10) : null;
    return (!filterDate || ticketDate === filterDate) && matchSearch;
  });

  return (
    <div className="ticket-page-wrapper">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="dashboard-header">
          <div className="title-section">
            <h1 className="page-title">Ticket Registry</h1>
            <p className="page-subtitle">Manage customer service requests</p>
          </div>
          
          <div className="stats-card">
             <div className="stats-icon"><Inbox size={20} /></div>
             <div className="stats-info">
                <p className="stats-label">Total Entries</p>
                <p className="stats-value">{totalCount}</p>
             </div>
          </div>
        </div>

        {/* FILTERS */}
        <div className="filter-grid">
          <div className="search-input-wrapper">
            <Search className="input-icon" size={18} />
            <input
              type="text"
              placeholder="Search customer name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="registry-input"
            />
          </div>
          <div className="date-input-wrapper">
            <CalendarIcon className="input-icon" size={18} />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="registry-input date-picker"
            />
          </div>
        </div>

        {/* REGISTRY TABLE */}
        <div className="registry-card shadow-2xl">
          <div className="table-scroll-area">
            <table className="registry-table">
              <thead>
                <tr>
                  <th>Visual ID</th>
                  <th>Customer Info</th>
                  <th>Request Summary</th>
                  <th>Status</th>
                  <th>Time Received</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                   <tr><td colSpan="5" className="table-loader">Synchronizing Registry...</td></tr>
                ) : filteredTickets.map((ticket) => (
                    <tr key={ticket.id} onClick={() => setSelectedTicket(ticket)} className="registry-row">
                      <td><div className="visual-badge"><MessageSquare size={16} /></div></td>
                      <td>
                        <p className="customer-name">{ticket.name}</p>
                        <p className="customer-phone">{ticket.phone}</p>
                      </td>
                      <td><p className="request-summary">{ticket.message}</p></td>
                      <td>
                        <span className={`status-pill ${getStatusClass(ticket.status)}`}>
                          {ticket.status || "New"}
                        </span>
                      </td>
                      <td>
                        <div className="time-display">
                           <Clock size={12} /> {ticket.createdAt?.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                        </div>
                      </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGINATION */}
        <div className="pagination-wrapper">
          <button onClick={() => currentPage > 1 && fetchPage(currentPage - 1)} disabled={currentPage === 1 || loading} className="pagi-btn-nav">
            <ChevronLeft size={20} />
          </button>
          <div className="pagi-numbers">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => fetchPage(i + 1)}
                className={`pagi-number ${currentPage === i + 1 ? 'active' : ''}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button onClick={() => currentPage < totalPages && fetchPage(currentPage + 1)} disabled={currentPage === totalPages || loading} className="pagi-btn-nav">
            <ChevronRight size={20} />
          </button>
        </div>

        <TicketDetailsModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          onUpdateStatus={updateTicketStatus}
        />
      </div>
    </div>
  );
}