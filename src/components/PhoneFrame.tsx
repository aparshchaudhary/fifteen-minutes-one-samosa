import React from 'react';
import { Wifi, BatteryMedium, Signal } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  time?: string;
  showBezel?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  time = '9:41',
  showBezel = true
}) => {
  if (!showBezel) {
    return <div className="w-full h-full bg-white flex flex-col">{children}</div>;
  }

  return (
    <div className="relative mx-auto w-full max-w-[390px] h-[812px] bg-white rounded-[44px] shadow-2xl ring-1 ring-slate-900/10 overflow-hidden flex flex-col border-[8px] border-slate-900 select-none">
      {/* Dynamic Island / Notch */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-900 rounded-full z-50 flex items-center justify-between px-2">
        <div className="w-2.5 h-2.5 rounded-full bg-slate-800/80"></div>
        <div className="w-2 h-2 rounded-full bg-purple-500/80 animate-pulse"></div>
      </div>

      {/* Top Status Bar */}
      <div className="pt-3 px-7 pb-1 flex justify-between items-center text-xs font-semibold text-slate-800 bg-white z-40 select-none">
        <span>{time}</span>
        <div className="flex items-center space-x-1.5 text-slate-800">
          <Signal className="w-3.5 h-3.5" />
          <Wifi className="w-3.5 h-3.5" />
          <BatteryMedium className="w-4 h-4" />
        </div>
      </div>

      {/* Main Screen Content with scroll container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col bg-slate-50 relative">
        {children}
      </div>

      {/* Bottom Home Indicator */}
      <div className="py-1.5 bg-white flex justify-center items-center z-40">
        <div className="w-32 h-1 bg-slate-300 rounded-full"></div>
      </div>
    </div>
  );
};
