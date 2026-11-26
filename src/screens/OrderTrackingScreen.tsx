import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  ChefHat,
  Store,
  Clock,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  BellRing,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { BottomNav } from '../components/BottomNav';
import { OrderStatus } from '../types';

export const OrderTrackingScreen: React.FC = () => {
  const {
    navigateTo,
    currentOrder,
    advanceTrackingStage,
    updateOrderStatus,
    setCurrentRole
  } = useOrder();

  const token = currentOrder?.token || 'A128';
  const currentStatus = currentOrder?.status || 'almost_ready';

  // The 6 stages requested
  const stages: {
    id: OrderStatus;
    title: string;
    subtitle: string;
    time: string;
  }[] = [
    {
      id: 'placed',
      title: 'Order Placed',
      subtitle: 'Order received by canteen system',
      time: currentOrder?.placedTime || '9:41 AM'
    },
    {
      id: 'accepted',
      title: 'Accepted',
      subtitle: 'Canteen Counter 2 accepted the order',
      time: '9:42 AM'
    },
    {
      id: 'preparing',
      title: 'In Preparation',
      subtitle: 'Cooking samosas & beverages fresh',
      time: '9:44 AM'
    },
    {
      id: 'almost_ready',
      title: 'Almost Ready',
      subtitle: 'Packaging food & attaching token ticket...',
      time: '9:48 AM'
    },
    {
      id: 'ready',
      title: 'Ready for Pickup',
      subtitle: 'Pick up at Counter 2 (Ground Floor Food Court)',
      time: '9:51 AM'
    },
    {
      id: 'completed',
      title: 'Completed',
      subtitle: 'Handed over to student',
      time: '9:53 AM'
    }
  ];

  const stageOrder: OrderStatus[] = [
    'placed',
    'accepted',
    'preparing',
    'almost_ready',
    'ready',
    'completed'
  ];

  const currentIndex = stageOrder.indexOf(currentStatus);

  // If status is ready, automatically show ready screen or give prominent banner
  useEffect(() => {
    if (currentStatus === 'ready') {
      // Allow student to see ready screen
    }
  }, [currentStatus]);

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-50 min-h-full">
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => navigateTo('my_orders')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold text-slate-900 tracking-tight">Track Order</h1>

          <button
            onClick={() => setCurrentRole('vendor')}
            className="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-xs"
            title="Open Vendor Dashboard to change order status"
          >
            <span>Vendor</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        {/* Real-time Order Banner */}
        {currentStatus === 'ready' && (
          <div
            onClick={() => navigateTo('ready')}
            className="p-3 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/25 flex items-center justify-between cursor-pointer animate-bounce"
          >
            <div className="flex items-center gap-2">
              <BellRing className="w-5 h-5 animate-pulse" />
              <div>
                <span className="text-xs font-black block">Your Food is Ready!</span>
                <span className="text-[10px] text-emerald-100">Click to open Pickup Screen</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </div>
        )}

        {/* Token Badge Display */}
        <div className="bg-purple-50/90 border border-purple-200/80 rounded-2xl p-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">
              LPU Express Pickup
            </span>
            <div className="text-xl font-black text-purple-900">
              Token #{token}
            </div>
            <span className="text-[10px] text-slate-500">
              Student: {currentOrder?.studentName || 'Aarav Sharma'}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-medium">Counter</span>
            <span className="text-xs font-extrabold text-purple-700 bg-white px-2.5 py-1 rounded-xl shadow-xs border border-purple-100 inline-block">
              Counter 2
            </span>
          </div>
        </div>

        {/* 6-Stage Vertical Timeline Card */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
          <div className="space-y-5 relative">
            {stages.map((stage, idx) => {
              const stageIdx = stageOrder.indexOf(stage.id);
              const isCompleted = currentIndex > stageIdx;
              const isActive = currentIndex === stageIdx;
              const isPending = currentIndex < stageIdx;

              return (
                <div key={stage.id} className="relative flex items-start gap-4">
                  {/* Vertical connecting line */}
                  {idx < stages.length - 1 && (
                    <div
                      className={`absolute left-4 top-8 bottom-0 w-0.5 -ml-[1px] transition-colors duration-500 ${
                        currentIndex > stageIdx ? 'bg-emerald-500' : 'bg-slate-200'
                      }`}
                      style={{ height: 'calc(100% + 12px)' }}
                    />
                  )}

                  {/* Icon Indicator */}
                  <div className="relative z-10 flex-shrink-0">
                    {isCompleted ? (
                      <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    ) : isActive ? (
                      <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-lg shadow-purple-600/30 ring-4 ring-purple-100 pulse-glow">
                        {stage.id === 'preparing' ? (
                          <ChefHat className="w-4 h-4 animate-bounce" />
                        ) : stage.id === 'ready' ? (
                          <BellRing className="w-4 h-4 animate-ping" />
                        ) : (
                          <Clock className="w-4 h-4 animate-spin" />
                        )}
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-slate-200 text-slate-400 flex items-center justify-center">
                        <Store className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>

                  {/* Stage Text Content */}
                  <div className="flex-1 pt-0.5">
                    <div className="flex items-center justify-between">
                      <h3
                        className={`text-xs font-bold ${
                          isActive
                            ? 'text-purple-700'
                            : isCompleted
                            ? 'text-slate-900'
                            : 'text-slate-400'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <span className="text-[10px] font-medium text-slate-400">{stage.time}</span>
                    </div>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        isActive ? 'text-purple-600 font-medium' : 'text-slate-500'
                      }`}
                    >
                      {isActive ? (
                        <span className="font-semibold text-purple-700">
                          {stage.id === 'preparing'
                            ? 'Cooking on grill & fryers...'
                            : stage.id === 'almost_ready'
                            ? 'Packaging food & verifying token...'
                            : stage.subtitle}
                        </span>
                      ) : (
                        stage.subtitle
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Synchronization / Evaluator Control Bar */}
        <div className="bg-purple-50/70 rounded-2xl p-3 border border-purple-100 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-purple-900">
            <span>Live Demonstration Stage Advance</span>
            <span className="text-[10px] text-purple-600 font-normal">
              Syncs with Vendor
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <button
              onClick={() => currentOrder && updateOrderStatus(currentOrder.id, 'preparing')}
              className="py-1 text-[10px] font-bold bg-white text-purple-700 border border-purple-200 rounded-lg hover:bg-purple-100"
            >
              Set In Prep
            </button>
            <button
              onClick={() => {
                if (currentOrder) {
                  updateOrderStatus(currentOrder.id, 'ready');
                  navigateTo('ready');
                }
              }}
              className="py-1 text-[10px] font-bold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
            >
              Set Ready!
            </button>
            <button
              onClick={() => setCurrentRole('vendor')}
              className="py-1 text-[10px] font-bold bg-purple-700 text-white rounded-lg hover:bg-purple-800"
            >
              Open Vendor
            </button>
          </div>
        </div>

        {/* Action Button */}
        {currentStatus === 'ready' ? (
          <button
            onClick={() => navigateTo('ready')}
            className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all"
          >
            <span>Food is Ready! Open Pickup Screen</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => advanceTrackingStage()}
            className="w-full py-3.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-2xl flex items-center justify-center gap-2 text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
          >
            <span>Advance to Next Stage</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="orders" />
    </div>
  );
};
