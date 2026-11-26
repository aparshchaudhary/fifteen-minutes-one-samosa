import React from 'react';
import { ArrowLeft, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { BottomNav } from '../components/BottomNav';

export const CartScreen: React.FC = () => {
  const {
    navigateTo,
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartPlatformFee,
    cartTotal,
    totalCartItemCount
  } = useOrder();

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full">
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => navigateTo('menu')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold text-slate-900 tracking-tight">My Cart</h1>

          <div className="w-9"></div> {/* Spacer for balance */}
        </div>

        {cart.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto border border-purple-100">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Your cart is empty</h3>
              <p className="text-xs text-slate-500 mt-1">
                Add samosas, burger, or beverages to pre-order and skip the queue!
              </p>
            </div>
            <button
              onClick={() => navigateTo('menu')}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-purple-600/30"
            >
              Browse Canteen Menu
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm flex items-center justify-between gap-3"
                >
                  {/* Thumbnail */}
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-bold text-slate-900 truncate">{item.name}</h3>
                    <p className="text-xs font-extrabold text-slate-900 mt-0.5">₹{item.price}</p>
                  </div>

                  {/* Quantity controls matching mockup: [-] 1 [+] */}
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1">
                    <button
                      onClick={() => updateCartQuantity(item.id, -1)}
                      className="text-slate-600 hover:text-purple-600 font-bold p-0.5"
                    >
                      <Minus className="w-3 h-3 stroke-[2.5]" />
                    </button>
                    <span className="text-xs font-bold text-slate-800 w-3.5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(item.id, 1)}
                      className="text-slate-600 hover:text-purple-600 font-bold p-0.5"
                    >
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                    </button>
                  </div>

                  {/* Red Trash Delete Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Student Break Notice */}
            <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-2xl flex items-center gap-2.5 text-xs text-purple-900">
              <ShieldCheck className="w-4 h-4 text-purple-600 flex-shrink-0" />
              <span className="text-[11px] leading-snug">
                <strong>Express Pickup:</strong> Your food will be prepped before you reach the counter!
              </span>
            </div>

            {/* Bill Summary */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-2.5">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Bill Summary
              </h3>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800">₹{cartSubtotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span className="flex items-center gap-1">
                    Platform Fee
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1 rounded font-bold">LPU FREE</span>
                  </span>
                  <span className="font-semibold text-emerald-600">₹0</span>
                </div>
                <div className="border-t border-slate-100 pt-2 flex justify-between text-sm font-black text-slate-900">
                  <span>Total</span>
                  <span className="text-purple-700">₹{cartTotal}</span>
                </div>
              </div>
            </div>

            {/* Proceed to Order Button */}
            <button
              onClick={() => navigateTo('confirm')}
              className="w-full py-3.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
            >
              <span>Proceed to Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="menu" />
    </div>
  );
};
