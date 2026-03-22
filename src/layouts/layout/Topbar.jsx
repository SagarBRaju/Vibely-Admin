import { useState, useRef, useEffect } from "react";
import { User, LogOut, Shield, ChevronDown, Bell, Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Topbar = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const user = {
    email: "admin@vibely.io",
    role: "System Director",
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[70] bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
      <div className="px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-slate-900 rounded-xl flex items-center justify-center">
            <Globe size={18} className="text-white animate-pulse" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">
              Vibely <span className="text-indigo-600">Admin</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest"></p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <button
            className="p-2.5 text-slate-400 hover:text-slate-900 transition-colors relative"
            onClick={() => navigate("/notifications/my-notifications")}
          >
            <Bell size={20} strokeWidth={1.5} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

          <div className="h-8 w-px bg-slate-200" />

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="group flex items-center gap-3 pl-1 pr-3 py-1 rounded-full hover:bg-slate-100/50 transition-all border border-transparent hover:border-slate-200/60"
            >
              <div className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-105">
                <User size={18} strokeWidth={2} />
              </div>
              <ChevronDown
                size={14}
                className={`text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              />
            </button>

            {open && (
              <div className="absolute right-0 mt-4 w-72 bg-white border border-slate-100 rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] p-6 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">
                      Authenticated As
                    </p>
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {user.email}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50 rounded-xl">
                    <Shield size={14} className="text-indigo-600" />
                    <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest">
                      {user.role}
                    </span>
                  </div>

                  <div className="h-px bg-slate-100" />

                  <button
                    onClick={() => {
                      localStorage.clear();
                      window.location.href = "/";
                    }}
                    className="w-full flex items-center justify-between group bg-slate-900 hover:bg-red-600 p-4 rounded-2xl transition-all shadow-lg shadow-slate-200"
                  >
                    <span className="text-xs font-bold text-white uppercase tracking-[0.1em]">
                      Logout
                    </span>
                    <LogOut size={16} className="text-white" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
