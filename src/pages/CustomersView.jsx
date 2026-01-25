// src/pages/CustomersView.jsx
import React, { useState, useMemo } from 'react';
import { Plus, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { USERS_DATA } from '../data/mockData';

const CustomersView = () => {
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(USERS_DATA.length / itemsPerPage);

  const currentData = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return USERS_DATA.slice(start, start + itemsPerPage);
  }, [page]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-2xl font-bold text-white">Customers Management</h1>
           <p className="text-slate-400 mt-1">Manage user access and roles.</p>
        </div>
        <button className="px-4 py-2 bg-yellow-400 text-slate-900 font-bold rounded-lg flex items-center gap-2 hover:bg-yellow-300 transition-colors">
          <Plus className="w-4 h-4" /> Add Customer
        </button>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
                <th className="p-4 font-medium border-b border-slate-700">ID</th>
                <th className="p-4 font-medium border-b border-slate-700">Name</th>
                <th className="p-4 font-medium border-b border-slate-700">Email</th>
                <th className="p-4 font-medium border-b border-slate-700">Role</th>
                <th className="p-4 font-medium border-b border-slate-700">Status</th>
                <th className="p-4 font-medium border-b border-slate-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-700">
              {currentData.map((user) => (
                <tr key={user.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="p-4 text-slate-300">#{user.id}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-yellow-400">{user.name.charAt(0)}</div>
                      <span className="text-white font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-400">{user.email}</td>
                  <td className="p-4 text-slate-300">{user.role}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-400'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-slate-400 hover:text-white p-1"><MoreHorizontal className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-700 flex items-center justify-between">
           <span className="text-sm text-slate-400">
             Showing {((page - 1) * itemsPerPage) + 1} to {Math.min(page * itemsPerPage, USERS_DATA.length)} of {USERS_DATA.length} results
           </span>
           <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 border border-slate-700 rounded-md text-slate-400 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                <button key={pageNum} onClick={() => setPage(pageNum)} className={`w-8 h-8 rounded-md text-sm font-medium ${page === pageNum ? 'bg-yellow-400 text-slate-900' : 'border border-slate-700 text-slate-400 hover:bg-slate-700'}`}>
                  {pageNum}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-2 border border-slate-700 rounded-md text-slate-400 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed">
                <ChevronRight className="w-4 h-4" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
export default CustomersView;
