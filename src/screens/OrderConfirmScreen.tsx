import React, { useState } from 'react';
import {
  ArrowLeft,
  Smartphone,
  Wallet,
  Banknote,
  MapPin,
  Sparkles,
  User,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { PaymentMethod } from '../types';
import { BottomNav } from '../components/BottomNav';

export const OrderConfirmScreen: React.FC = () => {
  const {
    navigateTo,
    cart,
    cartSubtotal,
    cartPlatformFee,
    cartTotal,
    placeOrder,
    studentInfo,
    setStudentInfo
  } = useOrder();

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('upi');
  const [studentName, setStudentName] = useState(studentInfo.name);
  const [rollNumber, setRollNumber] = useState(studentInfo.roll);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handlePlaceOrder = () => {
    if (!studentName.trim() || !rollNumber.trim()) {
      setErrorMsg('Please enter student name and roll number.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    setStudentInfo({ name: studentName, roll: rollNumber });

    // Simulate quick instant order booking & token assignment
    setTimeout(() => {
      placeOrder(studentName, rollNumber, selectedMethod);
      setIsSubmitting(false);
    }, 500);
  };

  if (cart.length === 0) {
    return (
      <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full p-6 text-center">
        <div className="flex-1 flex flex-col items-center justify-center space-y-4">
          <AlertCircle className="w-12 h-12 text-slate-400" />
          <h2 className="text-base font-bold text-slate-800">Your cart is empty</h2>
          <p className="text-xs text-slate-500 max-w-xs">
            Please add food items from the menu before proceeding to checkout.
          </p>
          <button
            onClick={() => navigateTo('menu')}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/20"
          >
            Explore Canteen Menu
          </button>
        </div>
        <BottomNav activeTab="menu" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full">
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => navigateTo('cart')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold text-slate-900 tracking-tight">Confirm Order</h1>

          <div className="w-9"></div>
        </div>

        {/* Student Identification Details */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-purple-600" />
            Student Details (For Token Calling)
          </h2>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <label className="text-[10px] font-semibold text-slate-500 block mb-1">
                Student Name
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-800 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-slate-500 block mb-1">
                Roll Number
              </label>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="12019483"
                className="w-full px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-800 text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Order Details
          </h2>

          <div className="space-y-2 text-xs divide-y divide-slate-100">
            {cart.map((item) => (
              <div
                key={item.id}
                className="pt-2 first:pt-0 flex justify-between items-center text-slate-700"
              >
                <span className="font-medium">
                  {item.name} <span className="text-slate-400 font-normal">× {item.quantity}</span>
                </span>
                <span className="font-semibold text-slate-900">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}

            <div className="pt-3 flex justify-between items-center text-sm font-extrabold text-slate-900">
              <span>Total Amount</span>
              <span className="text-purple-700 font-black">₹{cartTotal}</span>
            </div>
          </div>
        </div>

        {/* Pickup Counter Location Card */}
        <div className="bg-purple-50/70 border border-purple-100 rounded-2xl p-3 flex items-start gap-2.5 text-xs">
          <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
          <div className="text-purple-950">
            <span className="font-bold">Designated Pickup: Counter 2</span>
            <p className="text-[11px] text-purple-700 mt-0.5">
              Block 34 Central Canteen • Express Counter for Pre-Ordered Tokens
            </p>
          </div>
        </div>

        {/* Payment Method Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Payment Method
          </h2>

          <div className="space-y-2.5">
            {/* UPI */}
            <label
              onClick={() => setSelectedMethod('upi')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                selectedMethod === 'upi'
                  ? 'border-purple-600 bg-purple-50/60 ring-1 ring-purple-600'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedMethod === 'upi' ? 'border-purple-600' : 'border-slate-300'
                  }`}
                >
                  {selectedMethod === 'upi' && (
                    <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                  )}
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900">
                    UPI (GPay / PhonePe / Paytm)
                  </span>
                  <p className="text-[10px] text-slate-400">Simulated instant UPI approval</p>
                </div>
              </div>
              <Smartphone className="w-4 h-4 text-purple-600" />
            </label>

            {/* Campus Wallet */}
            <label
              onClick={() => setSelectedMethod('campus_wallet')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                selectedMethod === 'campus_wallet'
                  ? 'border-purple-600 bg-purple-50/60 ring-1 ring-purple-600'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedMethod === 'campus_wallet'
                      ? 'border-purple-600'
                      : 'border-slate-300'
                  }`}
                >
                  {selectedMethod === 'campus_wallet' && (
                    <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                  )}
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900">Campus Wallet</span>
                  <p className="text-[10px] text-slate-400">LPU Student Card • Balance: ₹450</p>
                </div>
              </div>
              <Wallet className="w-4 h-4 text-purple-600" />
            </label>

            {/* Cash at Counter */}
            <label
              onClick={() => setSelectedMethod('cash')}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                selectedMethod === 'cash'
                  ? 'border-purple-600 bg-purple-50/60 ring-1 ring-purple-600'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedMethod === 'cash' ? 'border-purple-600' : 'border-slate-300'
                  }`}
                >
                  {selectedMethod === 'cash' && (
                    <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                  )}
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900">Cash at Counter</span>
                  <p className="text-[10px] text-slate-400">Pay when collecting at Counter 2</p>
                </div>
              </div>
              <Banknote className="w-4 h-4 text-emerald-600" />
            </label>
          </div>
        </div>

        {errorMsg && (
          <div className="p-2.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
            {errorMsg}
          </div>
        )}

        {/* Place Order Button */}
        <button
          onClick={handlePlaceOrder}
          disabled={isSubmitting || cart.length === 0}
          className="w-full py-3.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-98 disabled:opacity-50 text-white rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Securing Token & Placing Order...</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Place Order • ₹{cartTotal}</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="orders" />
    </div>
  );
};
