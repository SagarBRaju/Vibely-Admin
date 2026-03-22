import React, { useState } from "react";
import {
  Bell,
  CheckCircle2,
  Info,
  AlertTriangle,
  X,
  Trash2,
  Search,
  Filter,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const MyNotificationsPage = () => {
  const navigate = useNavigate();

  // Mock Data - In a real app, move this to your dashboardData.js
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "success",
      title: "System Backup Complete",
      description:
        "Daily automated backup of the production database finished successfully.",
      timestamp: "2 minutes ago",
      read: false,
      category: "System",
    },
    {
      id: 2,
      type: "alert",
      title: "New User Registration",
      description: "A new administrator account was created by SuperAdmin.",
      timestamp: "14 minutes ago",
      read: false,
      category: "Security",
    },
    {
      id: 3,
      type: "info",
      title: "Subscription Plan Update",
      description:
        "Premium Plan features have been updated globally for all users.",
      timestamp: "1 hour ago",
      read: true,
      category: "Billing",
    },
    {
      id: 4,
      type: "warning",
      title: "High API Latency",
      description:
        "Detected unusual latency spikes in the North America region.",
      timestamp: "3 hours ago",
      read: true,
      category: "Performance",
    },
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFE] p-6 lg:p-12 antialiased font-sans text-slate-900">
      <nav className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 shrink-0">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-2 hover:translate-x-1 transition-transform inline-block"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-1">
            Notifications
          </h1>
          <p className="text-sm font-medium text-slate-400">
            Manage your system alerts and activity updates
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 bg-white border border-slate-100 text-slate-600 px-6 py-3.5 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm"
          >
            <Check size={18} />
            Mark all read
          </button>
          <button className="flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white px-8 py-3.5 rounded-2xl text-sm font-bold transition-all shadow-xl shadow-slate-200 active:scale-95">
            <Trash2 size={18} />
            Clear All
          </button>
        </div>
      </nav>

      {/* --- CONTENT AREA --- */}
      <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full min-h-0">
        {/* FILTERS BAR */}
        <div className="flex items-center justify-between mb-6 shrink-0 bg-white/50 backdrop-blur-sm p-2 rounded-2xl border border-slate-50">
          <div className="flex gap-2">
            {["All", "Unread", "System", "Security"].map((tab) => (
              <button
                key={tab}
                className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${tab === "All" ? "bg-white shadow-sm text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300"
            />
            <input
              type="text"
              placeholder="Filter alerts..."
              className="bg-transparent border-none text-xs font-bold text-slate-600 pl-10 focus:ring-0"
            />
          </div>
        </div>

        {/* NOTIFICATIONS LIST */}
        <div className="flex-1 overflow-y-auto pr-4 space-y-4 scrollbar-hide">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`group relative flex items-start gap-6 p-6 rounded-[2rem] border transition-all duration-300 hover:scale-[1.01] ${
                n.read
                  ? "bg-white/40 border-slate-50 opacity-75"
                  : "bg-white border-white shadow-[0_15px_40px_rgba(0,0,0,0.03)]"
              }`}
            >
              {/* STATUS INDICATOR */}
              {!n.read && (
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-indigo-600 rounded-full" />
              )}

              {/* ICON */}
              <div
                className={`shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ${
                  n.type === "success"
                    ? "bg-emerald-50 text-emerald-600"
                    : n.type === "alert"
                      ? "bg-indigo-50 text-indigo-600"
                      : n.type === "warning"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-blue-50 text-blue-600"
                }`}
              >
                {n.type === "success" && <CheckCircle2 size={24} />}
                {n.type === "alert" && <Bell size={24} />}
                {n.type === "warning" && <AlertTriangle size={24} />}
                {n.type === "info" && <Info size={24} />}
              </div>

              {/* TEXT CONTENT */}
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
                    {n.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    {n.timestamp}
                  </span>
                </div>
                <h3
                  className={`text-lg font-bold tracking-tight mb-1 ${n.read ? "text-slate-600" : "text-slate-900"}`}
                >
                  {n.title}
                </h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-2xl">
                  {n.description}
                </p>
              </div>

              {/* ACTIONS */}
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => deleteNotification(n.id)}
                  className="p-3 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          ))}

          {notifications.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <Bell size={32} className="text-slate-200" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                All caught up!
              </h3>
              <p className="text-slate-400 mt-2">
                No new notifications to show right now.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyNotificationsPage;
