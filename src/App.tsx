import React, { useState } from 'react';
import { useOrder } from './context/OrderContext';
import { PhoneFrame } from './components/PhoneFrame';
import { HomeScreen } from './screens/HomeScreen';
import { MenuScreen } from './screens/MenuScreen';
import { CartScreen } from './screens/CartScreen';
import { OrderConfirmScreen } from './screens/OrderConfirmScreen';
import { TokenScreen } from './screens/TokenScreen';
import { OrderTrackingScreen } from './screens/OrderTrackingScreen';
import { OrderReadyScreen } from './screens/OrderReadyScreen';
import { PickupConfirmScreen } from './screens/PickupConfirmScreen';
import { MyOrdersScreen } from './screens/MyOrdersScreen';
import { VendorDashboard } from './screens/VendorDashboard';
import { AllScreensView } from './screens/AllScreensView';
import { DesignThinkingModal } from './components/DesignThinkingModal';
import {
  Smartphone,
  LayoutGrid,
  Store,
  BookOpen,
  RotateCcw,
  Sparkles,
  ShoppingBag,
  Bell,
  ChefHat
} from 'lucide-react';
import { ScreenType, ViewRole } from './types';

export const AppContent: React.FC = () => {
  const {
    currentScreen,
    currentRole,
    setCurrentRole,
    navigateTo,
    totalCartItemCount,
    resetDemoData,
    orders
  } = useOrder();

  const [showDTModal, setShowDTModal] = useState<boolean>(false);

  // Incoming pending orders count for operator badge
  const pendingOrdersCount = orders.filter((o) => o.status === 'placed').length;

  const screenSteps: { id: ScreenType; label: string; num: string }[] = [
    { id: 'home', label: '1. Home', num: '1' },
    { id: 'menu', label: '2. Menu', num: '2' },
    {
      id: 'cart',
      label: `3. Cart${totalCartItemCount > 0 ? ` (${totalCartItemCount})` : ''}`,
      num: '3'
    },
    { id: 'confirm', label: '4. Confirm', num: '4' },
    { id: 'token', label: '5. Token', num: '5' },
    { id: 'tracking', label: '6. Tracking', num: '6' },
    { id: 'ready', label: '7. Ready', num: '7' },
    { id: 'pickup_success', label: '8. Pickup', num: '8' },
    { id: 'my_orders', label: 'History', num: '📜' }
  ];

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'menu':
        return <MenuScreen />;
      case 'cart':
        return <CartScreen />;
      case 'confirm':
        return <OrderConfirmScreen />;
      case 'token':
        return <TokenScreen />;
      case 'tracking':
        return <OrderTrackingScreen />;
      case 'ready':
        return <OrderReadyScreen />;
      case 'pickup_success':
        return <PickupConfirmScreen />;
      case 'my_orders':
        return <MyOrdersScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      {/* Top University Project Header Bar */}
      <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Project Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-700 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-900/30 font-black text-lg">
              🥟
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-extrabold text-white tracking-tight">
                  Fifteen Minutes, One Samosa
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-700/50">
                  P20 • Team 5
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                INT335 – Design Thinking • Lovely Professional University
              </p>
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {/* Design Thinking Project Info Button */}
            <button
              onClick={() => setShowDTModal(true)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-purple-300 hover:text-purple-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-purple-400" />
              <span>Project Details</span>
            </button>

            {/* Reset Demo State Button */}
            <button
              onClick={resetDemoData}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Resets demo data to initial state"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset State</span>
            </button>

            {/* Role / Mode Switcher */}
            <div className="bg-slate-800/90 p-0.5 rounded-xl border border-slate-700 flex items-center">
              {/* Student App Mode */}
              <button
                onClick={() => setCurrentRole('student')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  currentRole === 'student'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Student App</span>
              </button>

              {/* Vendor Dashboard Mode */}
              <button
                onClick={() => setCurrentRole('vendor')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 relative transition-all ${
                  currentRole === 'vendor'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Vendor Dashboard</span>
                {pendingOrdersCount > 0 && (
                  <span className="w-4 h-4 bg-amber-500 text-slate-950 font-bold text-[10px] rounded-full flex items-center justify-center animate-pulse">
                    {pendingOrdersCount}
                  </span>
                )}
              </button>

              {/* 8 Screens Showcase Mode */}
              <button
                onClick={() => setCurrentRole('showcase')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  currentRole === 'showcase'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>8 Screens Showcase</span>
              </button>
            </div>
          </div>
        </div>

        {/* Screen Jump Bar (When in Student App Mode) */}
        {currentRole === 'student' && (
          <div className="max-w-7xl mx-auto mt-2 pt-2 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <span className="text-[10px] uppercase font-bold text-slate-500 whitespace-nowrap mr-1">
              Screen Navigator:
            </span>
            {screenSteps.map((step) => {
              const active = currentScreen === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => navigateTo(step.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-700/40'
                      : 'bg-slate-800/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full text-[9px] flex items-center justify-center font-bold ${
                      active ? 'bg-white text-purple-700' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {step.num}
                  </span>
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Body Content based on active Role */}
      <main className="flex-1 flex flex-col justify-center">
        {currentRole === 'vendor' ? (
          <VendorDashboard />
        ) : currentRole === 'showcase' ? (
          <AllScreensView
            onSelectScreen={(screen) => {
              setCurrentRole('student');
              navigateTo(screen);
            }}
          />
        ) : (
          <div className="w-full flex flex-col items-center py-6 px-4">
            {/* Phone Screen Frame */}
            <PhoneFrame time="9:41">{renderActiveScreen()}</PhoneFrame>

            <div className="mt-4 text-center max-w-sm space-y-1">
              <p className="text-[11px] text-slate-400">
                💡 Real-time synchronous prototype. Place an order here, then switch to the{' '}
                <button
                  onClick={() => setCurrentRole('vendor')}
                  className="text-purple-400 underline font-semibold hover:text-purple-300"
                >
                  Vendor Dashboard
                </button>{' '}
                to accept and mark it ready!
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-3 px-4 border-t border-slate-900 bg-slate-950 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto w-full gap-2">
        <div>
          <strong>INT335 – Design Thinking</strong> • Project ID: P20 • Team 5
        </div>
        <div className="text-[11px] text-slate-600">
          Lovely Professional University • Canteen Express Pre-Ordering System
        </div>
      </footer>

      {/* Design Thinking Modal */}
      <DesignThinkingModal
        isOpen={showDTModal}
        onClose={() => setShowDTModal(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return <AppContent />;
};
