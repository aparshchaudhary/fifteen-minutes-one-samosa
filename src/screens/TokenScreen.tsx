import React, { useEffect } from 'react';
import { Check, Clock, MapPin, Home, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useOrder } from '../context/OrderContext';

export const TokenScreen: React.FC = () => {
  const { navigateTo, currentOrder } = useOrder();

  useEffect(() => {
    // Fire festive celebration confetti!
    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.35 },
      colors: ['#7C3AED', '#A855F7', '#34D399', '#FBBF24']
    });
  }, []);

  const token = currentOrder?.token || '#A128';
  const prepTime = currentOrder?.estimatedMinutes || '10-12';

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full p-5 text-center">
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        {/* Celebration Icon */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30 animate-in zoom-in duration-300">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>
          {/* Confetti celebration dots */}
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-ping"></div>
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-bounce"></div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-1.5">
            Order Placed! <span>🎉</span>
          </h1>
          <p className="text-xs text-slate-500 max-w-[240px] mx-auto">
            Your food is now being prepared at LPU Central Canteen.
          </p>
        </div>

        {/* Token Card */}
        <div className="w-full bg-white rounded-3xl p-6 border border-purple-100 shadow-xl shadow-purple-500/5 space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Your Order Token
            </span>
            <div className="text-4xl font-black text-purple-700 tracking-tight py-1">
              {token}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-purple-50 rounded-full text-purple-800 text-xs font-semibold">
            <Clock className="w-4 h-4 text-purple-600" />
            <span>Estimated Time: ~{prepTime} minutes</span>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed pt-1 border-t border-slate-100">
            Show this token at the pickup counter when your order is ready.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-4">
        <button
          onClick={() => navigateTo('tracking')}
          className="w-full py-3.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
        >
          <MapPin className="w-4 h-4" />
          <span>Track My Order</span>
        </button>

        <button
          onClick={() => navigateTo('home')}
          className="w-full py-3 px-4 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>
    </div>
  );
};
