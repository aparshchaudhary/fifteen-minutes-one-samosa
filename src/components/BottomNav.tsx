import React from 'react';
import { Home, Store, FileText, User } from 'lucide-react';
import { useOrder } from '../context/OrderContext';

interface BottomNavProps {
  activeTab?: string;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab }) => {
  const {
    activeNavTab,
    setActiveNavTab,
    navigateTo,
    orders,
    totalCartItemCount,
    studentInfo,
    currentScreen
  } = useOrder();

  const current = activeTab || activeNavTab;
  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'completed' && o.status !== 'rejected'
  ).length;

  const handleNav = (tab: string) => {
    setActiveNavTab(tab);
    if (tab === 'home') {
      navigateTo('home');
    } else if (tab === 'menu') {
      navigateTo('menu');
    } else if (tab === 'orders') {
      navigateTo('my_orders');
    } else if (tab === 'profile') {
      alert(
        `LPU Student Identity:\n• Name: ${studentInfo.name}\n• Roll Number: ${studentInfo.roll}\n• Campus Wallet Balance: ₹450\n• Course: INT335 - Design Thinking`
      );
    }
  };

  return (
    <div className="bg-white border-t border-purple-100 px-6 py-2 flex items-center justify-between text-xs z-30 select-none shadow-sm">
      {/* Home */}
      <button
        onClick={() => handleNav('home')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          current === 'home' || currentScreen === 'home'
            ? 'text-purple-600 font-semibold'
            : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <Home
          className={`w-5 h-5 ${
            current === 'home' || currentScreen === 'home' ? 'stroke-[2.5]' : 'stroke-[1.8]'
          }`}
        />
        <span>Home</span>
      </button>

      {/* Menu */}
      <button
        onClick={() => handleNav('menu')}
        className={`flex flex-col items-center gap-1 relative transition-colors ${
          current === 'menu' || currentScreen === 'menu' || currentScreen === 'cart'
            ? 'text-purple-600 font-semibold'
            : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <Store
          className={`w-5 h-5 ${
            current === 'menu' || currentScreen === 'menu' || currentScreen === 'cart'
              ? 'stroke-[2.5]'
              : 'stroke-[1.8]'
          }`}
        />
        <span>Menu</span>
        {totalCartItemCount > 0 && currentScreen !== 'cart' && (
          <span className="absolute -top-1 -right-2 bg-purple-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-pulse">
            {totalCartItemCount}
          </span>
        )}
      </button>

      {/* Orders */}
      <button
        onClick={() => handleNav('orders')}
        className={`flex flex-col items-center gap-1 relative transition-colors ${
          current === 'orders' ||
          currentScreen === 'my_orders' ||
          currentScreen === 'tracking' ||
          currentScreen === 'ready' ||
          currentScreen === 'token' ||
          currentScreen === 'pickup_success'
            ? 'text-purple-600 font-semibold'
            : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <FileText
          className={`w-5 h-5 ${
            current === 'orders' ||
            currentScreen === 'my_orders' ||
            currentScreen === 'tracking'
              ? 'stroke-[2.5]'
              : 'stroke-[1.8]'
          }`}
        />
        <span>Orders</span>
        {activeOrdersCount > 0 && (
          <span className="absolute -top-0.5 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
        )}
      </button>

      {/* Profile */}
      <button
        onClick={() => handleNav('profile')}
        className={`flex flex-col items-center gap-1 transition-colors ${
          current === 'profile' ? 'text-purple-600 font-semibold' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <User className={`w-5 h-5 ${current === 'profile' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
        <span>Profile</span>
      </button>
    </div>
  );
};
