import React, { useState } from 'react';
import {
  ChefHat,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  Store,
  DollarSign,
  Package,
  User,
  Smartphone,
  Sparkles,
  Bell,
  RefreshCw,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { OrderStatus, Order } from '../types';

export const VendorDashboard: React.FC = () => {
  const { orders, updateOrderStatus, setCurrentRole, loadOrderForTracking } = useOrder();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [rejectionModalOrder, setRejectionModalOrder] = useState<Order | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string>('Item out of stock during rush hour');

  // Metrics
  const pendingCount = orders.filter((o) => o.status === 'placed').length;
  const preparingCount = orders.filter(
    (o) => o.status === 'accepted' || o.status === 'preparing' || o.status === 'almost_ready'
  ).length;
  const readyCount = orders.filter((o) => o.status === 'ready').length;
  const completedCount = orders.filter((o) => o.status === 'completed').length;
  const totalRevenue = orders
    .filter((o) => o.status === 'completed' || o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + o.total, 0);

  // Filtered orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.token.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterStatus === 'all') return true;
    if (filterStatus === 'pending') return order.status === 'placed';
    if (filterStatus === 'preparing')
      return (
        order.status === 'accepted' ||
        order.status === 'preparing' ||
        order.status === 'almost_ready'
      );
    if (filterStatus === 'ready') return order.status === 'ready';
    if (filterStatus === 'completed') return order.status === 'completed';
    return true;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'placed':
        return (
          <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold border border-amber-200 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
            New Order Placed
          </span>
        );
      case 'accepted':
        return (
          <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold border border-blue-200">
            Accepted
          </span>
        );
      case 'preparing':
        return (
          <span className="px-2.5 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold border border-purple-200 flex items-center gap-1">
            <ChefHat className="w-3.5 h-3.5 text-purple-600 animate-bounce" />
            In Preparation
          </span>
        );
      case 'almost_ready':
        return (
          <span className="px-2.5 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-bold border border-indigo-200">
            Almost Ready
          </span>
        );
      case 'ready':
        return (
          <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold border border-emerald-300 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Ready for Pickup!
          </span>
        );
      case 'completed':
        return (
          <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold border border-slate-200">
            Completed / Picked Up
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2.5 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold border border-red-200">
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const handleRejectConfirm = () => {
    if (rejectionModalOrder) {
      updateOrderStatus(rejectionModalOrder.id, 'rejected', rejectionReason);
      setRejectionModalOrder(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-6 space-y-6">
      {/* Top Banner & Navigation */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white tracking-tight">
                LPU Canteen Operator Portal
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Counter 2 Live
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Fifteen Minutes, One Samosa • Live Order Dispatch & Preparation Control
            </p>
          </div>
        </div>

        {/* Header Action */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentRole('student')}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-purple-600/20"
          >
            <Smartphone className="w-4 h-4" />
            <span>Switch to Student View</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {/* Pending */}
        <div className="p-4 bg-slate-800/80 rounded-2xl border border-amber-500/30 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-amber-400">New Incoming</span>
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white mt-1">{pendingCount}</div>
          <span className="text-[10px] text-slate-400">Requires acceptance</span>
        </div>

        {/* In Prep */}
        <div className="p-4 bg-slate-800/80 rounded-2xl border border-purple-500/30 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-purple-400">Cooking / Prep</span>
            <ChefHat className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-white mt-1">{preparingCount}</div>
          <span className="text-[10px] text-slate-400">On grill & fryers</span>
        </div>

        {/* Ready */}
        <div className="p-4 bg-slate-800/80 rounded-2xl border border-emerald-500/30 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-emerald-400">Ready at Counter</span>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white mt-1">{readyCount}</div>
          <span className="text-[10px] text-slate-400">Awaiting student collection</span>
        </div>

        {/* Completed */}
        <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-slate-300">Completed</span>
            <Package className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-black text-white mt-1">{completedCount}</div>
          <span className="text-[10px] text-slate-400">Picked up today</span>
        </div>

        {/* Revenue */}
        <div className="col-span-2 md:col-span-1 p-4 bg-gradient-to-br from-purple-900/60 to-indigo-900/60 rounded-2xl border border-purple-600/40 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-purple-300">Total Shift Value</span>
            <TrendingUp className="w-4 h-4 text-purple-300" />
          </div>
          <div className="text-2xl font-black text-white mt-1">₹{totalRevenue}</div>
          <span className="text-[10px] text-purple-200">Across {orders.length} orders</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-800/60 p-3 rounded-2xl border border-slate-700/80">
        {/* Status Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto no-scrollbar">
          {[
            { id: 'all', label: 'All Orders', count: orders.length },
            { id: 'pending', label: 'New', count: pendingCount },
            { id: 'preparing', label: 'In Prep', count: preparingCount },
            { id: 'ready', label: 'Ready', count: readyCount },
            { id: 'completed', label: 'Completed', count: completedCount }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                filterStatus === tab.id
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                  : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  filterStatus === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-600 text-slate-300'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Token (e.g. A128) or Student..."
            className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      {/* Orders Grid / Queue */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOrders.map((order) => {
          return (
            <div
              key={order.id}
              className={`bg-slate-800/90 rounded-2xl border p-4.5 space-y-4 shadow-md transition-all flex flex-col justify-between ${
                order.status === 'placed'
                  ? 'border-amber-500/70 shadow-amber-500/10'
                  : order.status === 'ready'
                  ? 'border-emerald-500/70 shadow-emerald-500/10'
                  : 'border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className="space-y-3">
                {/* Header: Token & Status */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Order Token
                    </span>
                    <div className="text-2xl font-black text-purple-400 tracking-tight">
                      #{order.token}
                    </div>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>

                {/* Student Info */}
                <div className="flex items-center justify-between text-xs p-2.5 bg-slate-900/60 rounded-xl border border-slate-700/60">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-purple-400" />
                    <div>
                      <span className="font-bold text-slate-200 block">{order.studentName}</span>
                      <span className="text-[10px] text-slate-400">Roll: {order.rollNumber}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-medium">Time</span>
                    <span className="text-xs font-semibold text-slate-300">{order.placedTime}</span>
                  </div>
                </div>

                {/* Ordered Items List */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Items ({order.items.reduce((s, i) => s + i.quantity, 0)})
                  </span>
                  <div className="space-y-1 max-h-36 overflow-y-auto custom-scrollbar pr-1">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-slate-900/40"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded bg-purple-950 text-purple-300 text-[11px] font-bold flex items-center justify-center border border-purple-800">
                            {item.quantity}×
                          </span>
                          <span className="font-medium text-slate-200">{item.name}</span>
                        </div>
                        <span className="text-slate-400 font-semibold">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial & Payment Details */}
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-700/60">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-400">Payment:</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        order.paymentStatus === 'paid'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'bg-amber-950 text-amber-300 border border-amber-800'
                      }`}
                    >
                      {order.paymentMethod.replace('_', ' ')} (
                      {order.paymentStatus === 'paid' ? 'PAID' : 'PAY AT COUNTER'})
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 mr-1">Total:</span>
                    <span className="text-sm font-black text-white">₹{order.total}</span>
                  </div>
                </div>

                {/* Rejection notice if any */}
                {order.status === 'rejected' && order.rejectionReason && (
                  <div className="p-2 bg-red-950/60 border border-red-800/80 rounded-xl text-xs text-red-300">
                    <strong>Reason:</strong> {order.rejectionReason}
                  </div>
                )}
              </div>

              {/* Action Buttons based on order stage */}
              <div className="pt-3 border-t border-slate-700/60">
                {order.status === 'placed' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => updateOrderStatus(order.id, 'accepted')}
                      className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Accept Order</span>
                    </button>
                    <button
                      onClick={() => setRejectionModalOrder(order)}
                      className="py-2.5 bg-red-900/60 hover:bg-red-900 text-red-200 border border-red-700/80 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                )}

                {order.status === 'accepted' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'preparing')}
                    className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md shadow-purple-600/20"
                  >
                    <ChefHat className="w-4 h-4" />
                    <span>Start Cooking / Preparation</span>
                  </button>
                )}

                {order.status === 'preparing' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'almost_ready')}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md shadow-indigo-600/20"
                  >
                    <Clock className="w-4 h-4" />
                    <span>Mark Almost Ready (Packing)</span>
                  </button>
                )}

                {order.status === 'almost_ready' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'ready')}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-600/30 animate-pulse"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Call Student: Ready for Pickup!</span>
                  </button>
                )}

                {order.status === 'ready' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'completed')}
                    className="w-full py-2.5 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <Package className="w-4 h-4" />
                    <span>Confirm Handover & Pickup</span>
                  </button>
                )}

                {order.status === 'completed' && (
                  <div className="py-2 text-center text-xs font-semibold text-slate-400 bg-slate-900/60 rounded-xl border border-slate-800">
                    ✨ Order Successfully Picked Up & Completed
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {filteredOrders.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-500 text-sm space-y-2">
            <Package className="w-10 h-10 mx-auto text-slate-600" />
            <p>No orders found matching this filter.</p>
          </div>
        )}
      </div>

      {/* Order Rejection Modal */}
      {rejectionModalOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-3xl w-full max-w-sm p-6 shadow-2xl border border-red-500/40 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-500" />
              Reject Order #{rejectionModalOrder.token}
            </h3>
            <p className="text-xs text-slate-300">
              Provide a reason for student notification (e.g. out of samosas or gas issue):
            </p>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full p-2.5 text-xs bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              rows={3}
            />
            <div className="flex gap-2">
              <button
                onClick={() => setRejectionModalOrder(null)}
                className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleRejectConfirm}
                className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
