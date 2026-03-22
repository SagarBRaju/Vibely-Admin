import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { UserPlus, Bell, Layers, ArrowUpRight, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DASHBOARD_DATA } from "../../data/dashboardData";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { header, metrics, analytics, feed, navigation } = DASHBOARD_DATA;

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFE] p-6 lg:p-12 antialiased font-sans text-slate-900">
      <nav className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 shrink-0">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-1">
            {header.title}
          </h1>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)] animate-pulse" />
            <p className="text-sm font-medium text-slate-400">
              {header.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <button
            onClick={() => navigate("/users")}
            className="flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white px-8 py-4 rounded-2xl text-sm font-bold transition-all shadow-xl shadow-slate-200 active:scale-95"
          >
            <UserPlus size={18} />
            {header.actionText}
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 shrink-0">
        {metrics.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-[0_20px_50px_rgba(0,0,0,0.02)] group hover:shadow-[0_30px_60px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-500"
          >
            <div
              className={`w-14 h-14 bg-${item.theme}-50/50 text-${item.theme}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}
            >
              <item.icon size={28} strokeWidth={1.5} />
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
              {item.label}
            </p>
            <div className="flex items-end justify-between">
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                {item.value}
              </h3>
              <div className="flex items-center text-[11px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg mb-1">
                <ArrowUpRight size={14} className="mr-0.5" /> {item.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 grid lg:grid-cols-12 gap-10 min-h-0">
        <div className="lg:col-span-8 bg-white rounded-[3rem] p-10 border border-slate-50 shadow-[0_20px_60px_rgba(0,0,0,0.02)] flex flex-col h-full">
          <div className="flex justify-between items-start mb-8 shrink-0">
            <div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                System Growth
              </h3>
              <p className="text-sm text-slate-400 font-medium mt-1">
                Analytical data mapping for the current term
              </p>
            </div>
            <div className="p-1 bg-slate-50 rounded-xl flex gap-1">
              {["6M", "1Y", "ALL"].map((t) => (
                <button
                  key={t}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black transition-all ${t === "6M" ? "bg-white shadow-sm text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={analytics}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="0"
                  vertical={false}
                  stroke="#f8fafc"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#cbd5e1", fontSize: 12, fontWeight: 700 }}
                  dy={15}
                />
                <Tooltip
                  cursor={{ stroke: "#f1f5f9" }}
                  contentStyle={{
                    borderRadius: "20px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#6366f1"
                  strokeWidth={5}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white rounded-[3rem] p-10 border border-slate-50 shadow-[0_20px_60px_rgba(0,0,0,0.02)] flex flex-col h-full">
          <h3 className="text-xl font-bold text-slate-900 mb-8 shrink-0">
            Recent Activity
          </h3>
          <div className="flex-1 overflow-y-auto pr-2 space-y-8 scrollbar-hide">
            {feed.map((item, i) => (
              <div key={i} className="flex gap-5 items-start group">
                <div
                  className={`w-1.5 h-12 rounded-full bg-${item.status}-500/20 group-hover:bg-${item.status}-500 transition-all duration-300`}
                />
                <div>
                  <p className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {item.user}
                  </p>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
                    {item.event}
                  </p>
                  <span className="text-[10px] font-bold text-slate-300 mt-1.5 block uppercase">
                    {item.timestamp} ago
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 bg-slate-900 hover:bg-indigo-600 text-white rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-lg active:scale-95">
            View All Activity
          </button>
        </div>
      </div>

      <div className="mt-12 shrink-0">
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">
            App Management
          </h3>
          <div className="h-px flex-1 bg-slate-100" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {navigation.map((route, i) => (
            <div
              key={i}
              onClick={() => navigate(route.path)}
              className="bg-white p-7 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer group"
            >
              <div
                className={`w-14 h-14 mx-auto ${route.bg} ${route.color} rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-[12deg] transition-transform`}
              >
                <route.icon size={26} strokeWidth={2} />
              </div>
              <p className="text-sm font-bold text-slate-700 text-center">
                {route.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
