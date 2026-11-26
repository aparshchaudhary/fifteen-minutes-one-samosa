import React, { useState } from 'react';
import { Check, RotateCcw, Star, Clock, Sparkles } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { BottomNav } from '../components/BottomNav';
import { FeedbackModal } from '../components/FeedbackModal';

export const PickupConfirmScreen: React.FC = () => {
  const { currentOrder, resetDemoData, navigateTo } = useOrder();
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  const token = currentOrder?.token || 'A128';
  const counter = currentOrder?.counter || 'Counter 2 (Express Food Court)';

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full">
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-5 flex flex-col justify-center items-center text-center space-y-6">
        {/* Big Green Success Shield */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/25 animate-in zoom-in duration-300">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center border-2 border-white text-xs">
            ✨
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1.5">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Order Completed!
          </h1>
          <p className="text-xs text-slate-500 max-w-[240px] mx-auto leading-relaxed">
            Thank you for ordering at LPU Canteen. Enjoy your food and have a great lecture!
          </p>
        </div>

        {/* Token Card */}
        <div className="w-full max-w-xs bg-white rounded-3xl p-5 border border-purple-100 shadow-sm space-y-3">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Collection Verified
            </span>
            <div className="text-3xl font-black text-purple-700">
              Token #{token}
            </div>
            <p className="text-xs font-semibold text-slate-600">
              Picked up at {counter}
            </p>
          </div>

          {/* Time Saved Stat for Design Thinking evaluation */}
          <div className="p-3 bg-purple-50 rounded-2xl border border-purple-100 flex items-center justify-between text-xs text-purple-900">
            <span className="flex items-center gap-1.5 font-bold">
              <Clock className="w-4 h-4 text-purple-600" /> Time Saved:
            </span>
            <span className="font-extrabold text-purple-700 bg-white px-2 py-0.5 rounded-lg border border-purple-100 shadow-xs">
              ~15-18 mins
            </span>
          </div>

          {currentOrder?.feedback && (
            <div className="p-2 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800">
              <strong>Your Feedback:</strong> {currentOrder.feedback.rating}★ &ldquo;{currentOrder.feedback.comment}&rdquo;
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-xs space-y-2.5 pt-2">
          {/* Order Again */}
          <button
            onClick={() => navigateTo('menu')}
            className="w-full py-3.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Order Again</span>
          </button>

          {/* Give Feedback */}
          <button
            onClick={() => setShowFeedbackModal(true)}
            className="w-full py-3 px-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-xs hover:border-purple-300 transition-all"
          >
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{currentOrder?.feedback ? 'Update Feedback' : 'Give Feedback'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="orders" />

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
      />
    </div>
  );
};
