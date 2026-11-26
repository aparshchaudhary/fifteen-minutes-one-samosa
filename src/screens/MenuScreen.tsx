import React, { useState } from 'react';
import { ArrowLeft, Search, Plus, Minus, ShoppingBag, X } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { MENU_ITEMS } from '../data/menuData';
import { CategoryType } from '../types';
import { BottomNav } from '../components/BottomNav';

export const MenuScreen: React.FC = () => {
  const {
    navigateTo,
    cart,
    addToCart,
    updateCartQuantity,
    selectedCategory,
    setSelectedCategory,
    cartTotal,
    totalCartItemCount
  } = useOrder();

  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const categories: CategoryType[] = ['All', 'Snacks', 'Meals', 'Beverages'];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase()) ||
                         item.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const getItemQuantity = (id: string) => {
    const item = cart.find((i) => i.id === id);
    return item ? item.quantity : 0;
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

          <h1 className="text-base font-bold text-slate-900 tracking-tight">Menu</h1>

          <button
            onClick={() => setShowSearch(!showSearch)}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors shadow-sm ${
              showSearch
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white border-slate-200 text-slate-700 hover:text-purple-600'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Search Bar (expandable) */}
        {showSearch && (
          <div className="relative animate-in fade-in duration-150">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search samosa, burger, maggi..."
              className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-white border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-purple-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Menu Items List */}
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const qty = getItemQuantity(item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm hover:border-purple-200 transition-all flex items-center justify-between gap-3 group"
              >
                {/* Item Thumbnail */}
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {/* Veg indicator dot */}
                  <div className="absolute top-1 left-1 w-3 h-3 bg-white/95 rounded border border-emerald-600 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 pr-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-slate-900 truncate">{item.name}</h3>
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{item.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-extrabold text-slate-900">₹{item.price}</span>
                    <span className="text-[10px] text-purple-600 bg-purple-50 font-medium px-1.5 py-0.2 rounded">
                      {item.prepTime}
                    </span>
                  </div>
                </div>

                {/* Action button */}
                <div className="flex-shrink-0">
                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(item)}
                      className="w-8 h-8 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-95 text-white flex items-center justify-center transition-all shadow-sm shadow-purple-600/30"
                      title="Add to Cart"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-purple-50 border border-purple-200 rounded-xl p-1">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-lg bg-white text-purple-700 flex items-center justify-center shadow-xs hover:bg-purple-100 transition-colors"
                      >
                        <Minus className="w-3 h-3 stroke-[2.5]" />
                      </button>
                      <span className="text-xs font-bold text-purple-900 w-4 text-center">
                        {qty}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-xs hover:bg-purple-700 transition-colors"
                      >
                        <Plus className="w-3 h-3 stroke-[2.5]" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="py-12 text-center text-slate-400 text-xs">
              No food items found matching your filter.
            </div>
          )}
        </div>
      </div>

      {/* Floating Bottom Cart Bar if items in cart */}
      {totalCartItemCount > 0 && (
        <div className="p-3 bg-white border-t border-purple-100 shadow-md">
          <button
            onClick={() => navigateTo('cart')}
            className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-2xl flex items-center justify-between text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
          >
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
                <ShoppingBag className="w-3.5 h-3.5" />
              </div>
              <span>{totalCartItemCount} {totalCartItemCount === 1 ? 'item' : 'items'} in cart</span>
            </div>
            <div className="flex items-center gap-1">
              <span>View Cart • ₹{cartTotal}</span>
              <span>→</span>
            </div>
          </button>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav activeTab="menu" />
    </div>
  );
};
