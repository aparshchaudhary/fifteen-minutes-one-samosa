import React from 'react';
import { PhoneFrame } from '../components/PhoneFrame';
import { HomeScreen } from './HomeScreen';
import { MenuScreen } from './MenuScreen';
import { CartScreen } from './CartScreen';
import { OrderConfirmScreen } from './OrderConfirmScreen';
import { TokenScreen } from './TokenScreen';
import { OrderTrackingScreen } from './OrderTrackingScreen';
import { OrderReadyScreen } from './OrderReadyScreen';
import { PickupConfirmScreen } from './PickupConfirmScreen';
import { useOrder } from '../context/OrderContext';
import { ExternalLink, Sparkles } from 'lucide-react';
import { ScreenType } from '../types';

export const AllScreensView: React.FC<{ onSelectScreen: (screen: ScreenType) => void }> = ({ onSelectScreen }) => {
  const screens: { id: ScreenType; title: string; number: number; component: React.ReactNode }[] = [
    { id: 'home', number: 1, title: '1. Home / Welcome', component: <HomeScreen /> },
    { id: 'menu', number: 2, title: '2. Food Menu', component: <MenuScreen /> },
    { id: 'cart', number: 3, title: '3. Cart', component: <CartScreen /> },
    { id: 'confirm', number: 4, title: '4. Order Confirmation', component: <OrderConfirmScreen /> },
    { id: 'token', number: 5, title: '5. Token Generated', component: <TokenScreen /> },
    { id: 'tracking', number: 6, title: '6. Order Tracking', component: <OrderTrackingScreen /> },
    { id: 'ready', number: 7, title: '7. Order Ready', component: <OrderReadyScreen /> },
    { id: 'pickup_success', number: 8, title: '8. Pickup Confirmation', component: <PickupConfirmScreen /> },
  ];

  return (
    <div className="w-full py-6 px-4">
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
          <Sparkles className="w-3.5 h-3.5" /> Complete Design Thinking Journey Showcase
        </span>
        <h2 className="text-2xl font-black text-slate-100">
          All 8 Project Prototype Screens
        </h2>
        <p className="text-xs text-slate-400">
          Side-by-side walkthrough matching the university project presentation board. Click &ldquo;Open Interactive&rdquo; on any screen to test it individually!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-[1700px] mx-auto">
        {screens.map((s) => (
          <div key={s.id} className="flex flex-col items-center space-y-3">
            {/* Screen Banner Pill matching the user mockup */}
            <div className="flex items-center justify-between w-full max-w-[340px] px-2">
              <span className="px-4 py-1.5 bg-purple-700 text-white text-xs font-extrabold rounded-full shadow-md shadow-purple-900/40">
                {s.title}
              </span>
              <button
                onClick={() => onSelectScreen(s.id)}
                className="text-[11px] font-bold text-purple-300 hover:text-white flex items-center gap-1 transition-colors"
                title="Test this screen in interactive mode"
              >
                <span>Interactive</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>

            {/* Scaled/Fitted Phone Frame */}
            <div className="w-full max-w-[340px] h-[680px] rounded-[36px] overflow-hidden shadow-2xl border-[6px] border-slate-800 bg-white flex flex-col relative group">
              <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
                {s.component}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
