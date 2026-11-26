import React from 'react';
import {
  ShoppingBag,
  Bell,
  Utensils,
  FileText,
  MapPin,
  Tag,
  ArrowRight,
  Zap,
  Sparkles,
  Plus,
  Clock,
  Star
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { MENU_ITEMS } from '../data/menuData';
import { BottomNav } from '../components/BottomNav';

export const HomeScreen: React.FC = () => {
  const { navigateTo, currentOrder, addToCart } = useOrder();

  const featuredItems = MENU_ITEMS.slice(0, 3); // Samosa, Veg Burger, Paneer Roll

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full">
      {/* Scrollable Content */}
      <div className="p-4 space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shadow-sm border border-purple-200">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                LPU Canteen
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-purple-100 text-purple-700">
                  P20
                </span>
              </h1>
              <p className="text-[11px] text-slate-500 font-medium">
                Lovely Professional University
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              alert(
                'LPU Canteen Alerts:\n• Counter 2 express pickup active\n• 15-minute lecture transition rush is moderate.'
              )
            }
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-purple-600 hover:border-purple-200 transition-colors relative shadow-sm"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-purple-600 rounded-full ring-2 ring-white"></span>
          </button>
        </div>

        {/* Live Break Indicator */}
        <div className="flex items-center justify-between px-3 py-2 bg-purple-50/80 rounded-xl border border-purple-100 text-xs">
          <div className="flex items-center gap-1.5 text-purple-800 font-medium">
            <Zap className="w-3.5 h-3.5 text-purple-600 fill-purple-600" />
            <span>
              Break Rush: <strong>Moderate</strong> (Counter 2 Express)
            </span>
          </div>
          <span className="text-[11px] font-bold text-purple-700 bg-purple-200/60 px-2 py-0.5 rounded-md">
            ~10 min wait
          </span>
        </div>

        {/* Welcome Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-100 via-purple-50 to-indigo-100 p-5 border border-purple-200/70 shadow-sm">
          {/* Subtle decorative circles */}
          <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-purple-300/20 blur-xl"></div>
          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-indigo-300/20 blur-lg"></div>

          <div className="relative z-10 flex flex-col space-y-3">
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  Hi, Student!
                </h2>
                <span className="text-xl">👋</span>
              </div>
              <p className="text-xs text-slate-600 mt-1 max-w-[210px] leading-relaxed">
                Order your food, get a token and pick up without waiting in long queues.
              </p>
            </div>

            {/* Illustration Graphic - Canteen building */}
            <div className="absolute right-3 bottom-3 w-28 h-28 pointer-events-none opacity-90">
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
                <ellipse cx="140" cy="180" rx="45" ry="15" fill="#C7D2FE" />
                <circle cx="165" cy="120" r="22" fill="#86EFAC" />
                <circle cx="178" cy="130" r="16" fill="#4ADE80" />
                <rect x="163" y="135" width="6" height="35" fill="#78350F" rx="2" />
                
                <rect x="70" y="85" width="85" height="85" rx="6" fill="#FDE047" />
                <rect x="75" y="90" width="75" height="75" rx="4" fill="#FEF08A" />
                <polygon points="60,85 112,45 165,85" fill="#EF4444" />
                <rect x="68" y="85" width="89" height="14" rx="2" fill="#DC2626" />
                <rect x="85" y="102" width="55" height="18" rx="3" fill="#B91C1C" />
                <text x="112" y="115" fontSize="9" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
                  CANTEEN
                </text>
                <rect x="90" y="128" width="45" height="35" rx="2" fill="#1E293B" />
                <rect x="93" y="131" width="39" height="15" fill="#60A5FA" />
              </svg>
            </div>

            {/* Order Now Button */}
            <div className="pt-2">
              <button
                onClick={() => navigateTo('menu')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-xs font-bold rounded-2xl shadow-lg shadow-purple-600/30 transition-all group"
              >
                <span>Order Now</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Access Grid (2x2) */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {/* Menu */}
          <button
            onClick={() => navigateTo('menu')}
            className="p-3.5 bg-white rounded-2xl border border-slate-200/80 hover:border-purple-300 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group text-center"
          >
            <div className="w-11 h-11 rounded-2xl bg-purple-50 group-hover:bg-purple-100 text-purple-600 flex items-center justify-center transition-colors">
              <Utensils className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Menu</span>
          </button>

          {/* My Orders */}
          <button
            onClick={() => navigateTo('my_orders')}
            className="p-3.5 bg-white rounded-2xl border border-slate-200/80 hover:border-purple-300 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group text-center relative"
          >
            <div className="w-11 h-11 rounded-2xl bg-purple-50 group-hover:bg-purple-100 text-purple-600 flex items-center justify-center transition-colors">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">My Orders</span>
          </button>

          {/* Track Order */}
          <button
            onClick={() => navigateTo('tracking')}
            className="p-3.5 bg-white rounded-2xl border border-slate-200/80 hover:border-purple-300 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group text-center"
          >
            <div className="w-11 h-11 rounded-2xl bg-purple-50 group-hover:bg-purple-100 text-purple-600 flex items-center justify-center transition-colors">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Track Order</span>
          </button>

          {/* Offers */}
          <button
            onClick={() =>
              alert('Student Special: Get ₹10 off on combos when paying with Campus Wallet!')
            }
            className="p-3.5 bg-white rounded-2xl border border-slate-200/80 hover:border-purple-300 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group text-center"
          >
            <div className="w-11 h-11 rounded-2xl bg-purple-50 group-hover:bg-purple-100 text-purple-600 flex items-center justify-center transition-colors">
              <Tag className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Offers</span>
          </button>
        </div>

        {/* Featured Campus Favorites */}
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Popular Break Snacks
            </h3>
            <button
              onClick={() => navigateTo('menu')}
              className="text-[11px] font-semibold text-purple-600 hover:text-purple-800"
            >
              See All →
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {featuredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-2 border border-slate-200 shadow-xs flex flex-col justify-between space-y-1.5"
              >
                <div className="w-full h-14 rounded-lg overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-slate-900 truncate">{item.name}</h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-extrabold text-slate-900">₹{item.price}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-5 h-5 rounded-md bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center transition-colors"
                      title="Add to cart"
                    >
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Active Order Preview Card (if any) */}
        {currentOrder && currentOrder.status !== 'completed' && (
          <div
            onClick={() => navigateTo('tracking')}
            className="p-3.5 bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 rounded-2xl text-white shadow-md cursor-pointer hover:shadow-lg transition-all flex items-center justify-between"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-purple-200">
                <Sparkles className="w-3.5 h-3.5" /> Active Order #{currentOrder.token}
              </div>
              <div className="text-xs font-bold capitalize">
                Status: {currentOrder.status.replace('_', ' ')}
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold bg-white/20 px-2.5 py-1.5 rounded-xl backdrop-blur-sm">
              <span>Track Live</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="home" />
    </div>
  );
};
