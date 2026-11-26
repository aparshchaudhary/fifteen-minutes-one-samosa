import React, { useState } from 'react';
import {
  ArrowLeft,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Star,
  MapPin,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { BottomNav } from '../components/BottomNav';
import { OrderStatus, Order } from '../types';
import { FeedbackModal } from '../components/FeedbackModal';

export const MyOrdersScreen: React.FC = () => {
  const { orders, navigateTo, loadOrderForTracking, reorderItems } = useOrder();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [feedbackOrder, setFeedbackOrder] = useState<Order | null>(null);

  const activeOrders = orders.filter((o) => o.status !== 'completed' && o.status !== 'rejected');
  const pastOrders = orders.filter((o) => o.status === 'completed' || o.status === 'rejected');

  const displayedOrders =
    filter === 'active' ? activeOrders : filter === 'completed' ? pastOrders : orders;

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'placed':
        return (
          <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-[10px] font-bold border border-amber-200">
            Order Placed
          </span>
        );
      case 'accepted':
        return (
          <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-[10px] font-bold border border-blue-200">
            Accepted
          </span>
        );
      case 'preparing':
        return (
          <span className="px-2 py-0.5 bg-purple-100 text-purple-800 rounded-full text-[10px] font-bold border border-purple-200 animate-pulse">
            In Preparation
          </span>
        );
      case 'almost_ready':
        return (
          <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded-full text-[10px] font-bold border border-indigo-200">
            Almost Ready
          </span>
        );
      case 'ready':
        return (
          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-bold border border-emerald-300 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            Ready for Pickup!
          </span>
        );
      case 'completed':
        return (
          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold border border-slate-200">
            Picked Up
          </span>
        );
      case 'rejected':
        return (
          <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded-full text-[10px] font-bold border border-red-200">
            Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full">
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => navigateTo('home')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold text-slate-900 tracking-tight">My Orders</h1>

          <div className="w-9"></div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 bg-slate-200/60 p-1 rounded-2xl">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'all'
                ? 'bg-white text-purple-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({orders.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'active'
                ? 'bg-white text-purple-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Active ({activeOrders.length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'completed'
                ? 'bg-white text-purple-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Past ({pastOrders.length})
          </button>
        </div>

        {/* Orders List */}
        <div className="space-y-3">
          {displayedOrders.map((order) => {
            const isActive = order.status !== 'completed' && order.status !== 'rejected';
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3 hover:border-purple-200 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black text-purple-700">
                      Token #{order.token}
                    </span>
                    <span className="text-[11px] text-slate-400">• {order.placedTime}</span>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>

                {/* Items Summary */}
                <div className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span className="font-medium text-slate-800">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="text-slate-500 font-semibold">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                  <div className="pt-1.5 border-t border-slate-200/60 flex justify-between font-extrabold text-slate-900">
                    <span>Total Amount</span>
                    <span className="text-purple-700">₹{order.total}</span>
                  </div>
                </div>

                {/* Pickup details */}
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1 text-purple-800 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-purple-600" />
                    {order.counter}
                  </span>
                  <span className="uppercase text-[10px] font-bold text-slate-400">
                    {order.paymentMethod.replace('_', ' ')}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="pt-1 flex items-center gap-2">
                  {isActive ? (
                    <button
                      onClick={() => loadOrderForTracking(order.id)}
                      className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-purple-600/20"
                    >
                      <span>Track Live Progress</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => reorderItems(order)}
                        className="flex-1 py-2 bg-slate-100 hover:bg-purple-50 text-purple-700 border border-slate-200 hover:border-purple-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reorder</span>
                      </button>
                      <button
                        onClick={() => setFeedbackOrder(order)}
                        className="flex-1 py-2 bg-white hover:bg-amber-50 text-amber-700 border border-slate-200 hover:border-amber-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                      >
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{order.feedback ? 'View Feedback' : 'Rate Food'}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

          {displayedOrders.length === 0 && (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">No orders here</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                You haven&apos;t placed any orders in this category yet.
              </p>
              <button
                onClick={() => navigateTo('menu')}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/20"
              >
                Browse Canteen Menu
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="orders" />

      {/* Feedback Modal */}
      {feedbackOrder && (
        <FeedbackModal
          isOpen={true}
          onClose={() => setFeedbackOrder(null)}
        />
      )}
    </div>
  );
};
