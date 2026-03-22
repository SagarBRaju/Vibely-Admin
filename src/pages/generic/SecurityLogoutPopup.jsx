import React, { useState, useEffect } from "react";
import { Lock, ShieldAlert, Loader2 } from "lucide-react";

export default function SecurityLogoutPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const handleUnauthorized = () => {
      setIsVisible(true);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            logoutUser();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    };

    window.addEventListener("unauthorized-access", handleUnauthorized);
    return () =>
      window.removeEventListener("unauthorized-access", handleUnauthorized);
  }, []);

  const logoutUser = () => {
    localStorage.removeItem("admin_token");
    window.location.href = "/login";
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/60 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-[0_32px_100px_-20px_rgba(0,0,0,0.4)] border border-slate-100 relative overflow-hidden text-center">
        {/* Animated Scanning Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-[scan_2s_linear_infinite]" />

        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 bg-red-500/10 rounded-3xl animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <ShieldAlert className="text-red-500" size={40} strokeWidth={1.5} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Security Breach Detected
        </h2>
        <p className="text-slate-500 text-sm mb-8 leading-relaxed">
          Your session has expired or been revoked. <br />
          <span className="font-bold text-slate-900">Emergency Logout</span> in
          progress for data protection.
        </p>

        {/* Action Button / Progress */}
        <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between border border-slate-100">
          <div className="flex items-center gap-3">
            <Loader2 className="animate-spin text-indigo-600" size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Redirecting in {countdown}s
            </span>
          </div>
          <button
            onClick={logoutUser}
            className="px-6 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-600 transition-colors"
          >
            Exit Now
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 opacity-30">
          <Lock size={12} />
          <span className="text-[9px] font-mono font-bold tracking-[0.2em]">
            Protocol // Alpha-9
          </span>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; backdrop-filter: blur(0px); }
          to { opacity: 1; backdrop-filter: blur(12px); }
        }
      `,
        }}
      />
    </div>
  );
}
