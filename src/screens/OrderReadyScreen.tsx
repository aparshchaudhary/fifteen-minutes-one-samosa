import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Store, Sparkles, BellRing } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useOrder } from '../context/OrderContext';
import { BottomNav } from '../components/BottomNav';

export const OrderReadyScreen: React.FC = () => {
  const { navigateTo, currentOrder, markAsPickedUp } = useOrder();

  const token = currentOrder?.token || 'A128';
  const counter = currentOrder?.counter || 'Counter 2 (Express Food Court)';

  useEffect(() => {
    // Joyful ready notification confetti
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.4 },
      colors: ['#F59E0B', '#10B981', '#7C3AED', '#3B82F6']
    });
  }, []);

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full">
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-5 flex flex-col justify-center text-center">
        {/* Top Header */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => navigateTo('tracking')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            Ready for Pickup!
          </div>
          <div className="w-9"></div>
        </div>

        {/* Cloche / Ready Illustration */}
        <div className="space-y-3">
          <div className="relative inline-block mx-auto">
            {/* Cloche SVG graphic with excitement rays */}
            <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center mx-auto shadow-inner border border-purple-200 relative">
              <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-md">
                {/* Excitement rays */}
                <line x1="20" y1="20" x2="10" y2="10" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
                <line x1="50" y1="12" x2="50" y2="2" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
                <line x1="80" y1="20" x2="90" y2="10" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
                
                {/* Cloche Handle */}
                <circle cx="50" cy="30" r="5" fill="#7C3AED" />
                {/* Cloche Dome */}
                <path d="M 22 65 C 22 38 78 38 78 65 Z" fill="#FBBF24" />
                <path d="M 28 65 C 28 44 72 44 72 65 Z" fill="#FDE047" />
                {/* Base Plate */}
                <rect x="15" y="65" width="70" height="7" rx="3" fill="#7C3AED" />
                <rect x="12" y="72" width="76" height="4" rx="2" fill="#E2E8F0" />
                
                {/* Steam squiggles */}
                <path d="M 45 22 Q 43 17 47 13" stroke="#CBD5E1" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M 55 22 Q 57 17 53 13" stroke="#CBD5E1" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-2">
              Your Order is Ready! <span className="text-emerald-500">✅</span>
            </h1>
            <p className="text-xs text-slate-500">
              Freshly packed and waiting at the express counter.
            </p>
          </div>
        </div>

        {/* Token & Counter Card */}
        <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xl shadow-purple-500/5 space-y-4 max-w-xs mx-auto w-full">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">
              Express Token
            </span>
            <span className="text-4xl font-black text-purple-700 tracking-tight">
              #{token}
            </span>
          </div>

          <div className="py-2.5 px-4 bg-purple-50 rounded-2xl border border-purple-100">
            <p className="text-xs font-bold text-purple-950">
              Please collect your food from:
            </p>
            <p className="text-sm font-black text-purple-700 mt-0.5">
              {counter}
            </p>
          </div>

          {/* Barcode / Token Scanner visual */}
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center space-y-1.5">
            <div className="flex gap-1 h-7 items-center opacity-80">
              {[3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2].map((w, i) => (
                <div
                  key={i}
                  className="bg-slate-800 rounded-xs h-full"
                  style={{ width: `${w * 2}px` }}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono text-slate-400">Scan at Counter 2 Scanner</span>
          </div>
        </div>

        {/* Mark as Picked Up Button */}
        <div className="pt-2">
          <button
            onClick={() => markAsPickedUp(currentOrder?.id)}
            className="w-full py-3.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Mark as Picked Up</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="orders" />
    </div>
  );
};
