import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  ArrowLeft,
  Key,
  Lock,
  LifeBuoy,
  ShieldCheck,
  Fingerprint,
  Command,
} from "lucide-react";

export default function UnauthorizedPage({ onBack, onRequestAccess }) {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans selection:bg-indigo-100">
      {/* Structural Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[520px] relative animate-[fadeIn_0.6s_ease-out]">
        {/* Main Interface Card */}
        <div className="bg-white border border-slate-200 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.05)] rounded-[3rem] p-10 md:p-14 text-center relative overflow-hidden">
          {/* Subtle Scanning Header */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent animate-[scan_4s_linear_infinite]" />

          {/* System Metadata Row */}
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-full border border-slate-100">
              <Command size={12} className="text-slate-400" />
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                Auth_Terminal_01
              </span>
            </div>
            <div className="text-[10px] font-bold text-slate-400 font-mono tracking-tighter">
              {time} • SYNC_OK
            </div>
          </div>

          {/* Centerpiece: Security Identity Icon */}
          <div className="relative w-28 h-28 mx-auto mb-10">
            {/* Soft Outer Ring */}
            <div className="absolute inset-0 border border-slate-100 rounded-[2.8rem] rotate-6 scale-110" />
            <div className="absolute inset-0 bg-white border border-slate-200 rounded-[2.8rem] shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
              <ShieldAlert
                className="text-slate-900"
                size={52}
                strokeWidth={1.2}
              />
            </div>
            {/* Status Indicator */}
            <div className="absolute -bottom-1 -right-1 bg-red-500 text-white p-2.5 rounded-2xl shadow-lg border-4 border-white">
              <Lock size={16} strokeWidth={2.5} />
            </div>
          </div>

          {/* Message Stack */}
          <div className="space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600/80">
              <Fingerprint size={12} />
              Identity Verification Required
            </div>

            <h1 className="text-4xl font-bold text-slate-900 tracking-tight leading-none">
              Restricted{" "}
              <span className="text-slate-300 font-light italic text-3xl">
                Module
              </span>
            </h1>

            <p className="text-slate-500 text-sm leading-relaxed max-w-[340px] mx-auto font-medium">
              You have successfully authenticated, but your account lacks the{" "}
              <span className="text-slate-900 font-bold italic underline decoration-indigo-500/30 underline-offset-4">
                Administrative Clearance
              </span>{" "}
              needed to access this cluster node.
            </p>
          </div>

          {/* Professional Action Grid */}
          <div className="space-y-4">
            <button
              onClick={onBack || (() => window.history.back())}
              className="group w-full bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl text-[11px] font-bold uppercase tracking-[0.25em] transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Return to Terminal
            </button>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={onRequestAccess}
                className="group flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/30 text-slate-600 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all"
              >
                <Key
                  size={14}
                  className="text-indigo-500 group-hover:scale-110 transition-transform"
                />
                Request Role
              </button>
              <button className="group flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all">
                <LifeBuoy
                  size={14}
                  className="text-slate-400 group-hover:rotate-45 transition-transform"
                />
                Support
              </button>
            </div>
          </div>

          {/* Footer Validation */}
          <div className="mt-14 pt-8 border-t border-slate-50 flex items-center justify-between opacity-60">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                Security Protocol Active
              </span>
            </div>
            <div className="text-[10px] font-mono font-bold text-slate-300">
              403_ACCESS_DENIED
            </div>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(500px); opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `,
        }}
      />
    </div>
  );
}
