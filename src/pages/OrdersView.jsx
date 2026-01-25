// src/pages/OrdersView.jsx
import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { ORDERS_DATA } from '../data/mockData';

const OrdersView = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = useMemo(() => {
    return ORDERS_DATA.filter(order =>
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
           <h1 className="text-2xl font-bold text-white">Orders List</h1>
           <p className="text-slate-400 mt-1">Track and manage client orders.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input type="text" placeholder="Search orders..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full sm:w-64 pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors" />
           </div>
           <button className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
              <Filter className="h-4 w-4" />
           </button>
        </div>
      </div>
      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden min-h-[400px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
                <th className="p-4 font-medium border-b border-slate-700">Order ID</th>
                <th className="p-4 font-medium border-b border-slate-700">Customer</th>
                <th className="p-4 font-medium border-b border-slate-700">Product</th>
                <th className="p-4 font-medium border-b border-slate-700">Date</th>
                <th className="p-4 font-medium border-b border-slate-700">Amount</th>
                <th className="p-4 font-medium border-b border-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-700">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="p-4 text-white font-medium">{order.id}</td>
                    <td className="p-4 text-slate-300">{order.customer}</td>
                    <td className="p-4 text-slate-400">{order.product}</td>
                    <td className="p-4 text-slate-400">{order.date}</td>
                    <td className="p-4 text-white font-medium">${order.amount.toFixed(2)}</td>
                    <td className="p-4"><StatusBadge status={order.status} /></td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-500">No orders found matching "{searchTerm}"</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default OrdersView;