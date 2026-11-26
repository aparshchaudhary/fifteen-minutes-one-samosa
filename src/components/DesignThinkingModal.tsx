import React from 'react';
import { X, Lightbulb, Users, Compass, Target, Clock, Award, CheckCircle2 } from 'lucide-react';

interface DesignThinkingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignThinkingModal: React.FC<DesignThinkingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl border border-purple-200 flex flex-col animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-2 text-xs font-semibold tracking-wide uppercase text-purple-200">
            <Award className="w-4 h-4" /> INT335 – Design Thinking • Project ID: P20 • Team 5
          </div>
          <h2 className="text-2xl font-black">Fifteen Minutes, One Samosa</h2>
          <p className="text-sm text-purple-100 mt-1">
            Lovely Professional University (LPU) Campus Canteen Express Pre-Order Prototype
          </p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 custom-scrollbar">
          {/* Problem Statement Card */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 font-bold text-red-800">
              <Clock className="w-4 h-4 text-red-600" /> The Core Problem
            </div>
            <p className="text-xs text-red-700 leading-relaxed">
              At Lovely Professional University, students have tight 15-minute lecture transition breaks. Hundreds of students arrive at canteens simultaneously, resulting in chaotic 20-person queues, slow order booking, delayed cash/UPI payments, and food collection bottlenecks. Students often skip meals or arrive late to their next lecture.
            </p>
          </div>

          {/* Design Thinking 5 Stages */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-4 h-4 text-purple-600" /> 5-Stage Design Thinking Framework
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 bg-purple-50/60 rounded-xl border border-purple-100 space-y-1">
                <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">1. Empathize</span>
                <p className="text-xs text-slate-600">
                  Observed rush hours at campus food courts. Interviewed 45+ students who voiced frustration over spending entire 15m breaks standing in lines.
                </p>
              </div>

              <div className="p-3.5 bg-purple-50/60 rounded-xl border border-purple-100 space-y-1">
                <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">2. Define</span>
                <p className="text-xs text-slate-600">
                  &ldquo;How might we allow LPU students to order food 5-10 minutes prior, get a digital token, and pick it up in under 60 seconds from an express counter?&rdquo;
                </p>
              </div>

              <div className="p-3.5 bg-purple-50/60 rounded-xl border border-purple-100 space-y-1">
                <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">3. Ideate</span>
                <p className="text-xs text-slate-600">
                  Token-driven express pickup system, live 4-stage food preparation timeline, automated queue notification, and seamless Campus Wallet integration.
                </p>
              </div>

              <div className="p-3.5 bg-purple-50/60 rounded-xl border border-purple-100 space-y-1">
                <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">4. Prototype</span>
                <p className="text-xs text-slate-600">
                  Developed this comprehensive 8-screen mobile prototype with connected state, live token generation (#A128), and pickup simulation.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1">
              <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">5. Test & Impact Metric</span>
              <p className="text-xs text-emerald-800">
                Peer testing demonstrated average wait time dropped from <strong>16 minutes to just 90 seconds</strong>, completely eliminating the risk of missing class!
              </p>
            </div>
          </div>

          {/* Project Details */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Course</div>
              <div className="text-xs font-bold text-slate-800">INT335</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Project ID</div>
              <div className="text-xs font-bold text-slate-800">P20</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Team</div>
              <div className="text-xs font-bold text-slate-800">Team 5</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Institution</div>
              <div className="text-xs font-bold text-slate-800">LPU Campus</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl text-xs transition-colors"
          >
            Close Project Overview
          </button>
        </div>
      </div>
    </div>
  );
};
