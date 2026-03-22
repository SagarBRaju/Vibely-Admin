import { useState, useMemo } from "react";
import {
  Mail,
  Bell,
  Smartphone,
  MessageCircle,
  Search,
  CheckCircle,
  X,
  Send,
  Users,
  BarChart3,
  ChevronRight,
  Filter,
  Calendar,
  Layers,
} from "lucide-react";

const channelIcons = {
  Email: { icon: Mail, color: "text-blue-500", bg: "bg-blue-50" },
  SMS: { icon: Smartphone, color: "text-purple-500", bg: "bg-purple-50" },
  WhatsApp: { icon: MessageCircle, color: "text-green-500", bg: "bg-green-50" },
  Push: { icon: Bell, color: "text-orange-500", bg: "bg-orange-50" },
};

const NotificationHistoryPage = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedNotification, setSelectedNotification] = useState(null);

  // Memoized calculations for a "Premium" look
  const filtered = useMemo(() => {
    return notifications.filter((n) =>
      n.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-[#FDFDFE] p-8 lg:p-12 antialiased selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 flex items-center gap-3">
              Campaign <span className="text-indigo-600">Insights</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">
              Engagement & Dispatch Repository
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-indigo-500 transition-all shadow-sm">
              <Filter size={14} /> Refine View
            </button>
            <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100">
              <Send size={14} /> New Broadcast
            </button>
          </div>
        </header>

        {/* SEARCH PROTOCOL */}
        <div className="relative w-full max-w-md group">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"
            size={18}
          />
          <input
            placeholder="Search campaign ID or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-[1.5rem] pl-14 pr-6 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/20 transition-all shadow-sm"
          />
        </div>

        {/* REFINED DATA GRID */}
        <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.02)] overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                <th className="py-6 px-10">Broadcast Campaign</th>
                <th>Targeting</th>
                <th>Delivery Nodes</th>
                <th>Conversion Performance</th>
                <th>Temporal Data</th>
                <th className="px-10 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((n) => {
                const openRate = ((n.opened / n.sent) * 100).toFixed(0);
                return (
                  <tr
                    key={n.id}
                    onClick={() => setSelectedNotification(n)}
                    className="group hover:bg-slate-50/50 transition-all cursor-pointer"
                  >
                    <td className="py-6 px-10">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                          <Layers size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900">
                            {n.title}
                          </p>
                          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tighter">
                            {n.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                        <Users size={14} className="text-indigo-400" />{" "}
                        {n.audience}
                      </div>
                    </td>

                    <td>
                      <div className="flex -space-x-2">
                        {n.channels.map((c) => {
                          const { icon: Icon, bg, color } = channelIcons[c];
                          return (
                            <div
                              key={c}
                              className={`w-9 h-9 rounded-xl ${bg} ${color} flex items-center justify-center border-2 border-white shadow-sm ring-1 ring-slate-100`}
                            >
                              <Icon size={14} />
                            </div>
                          );
                        })}
                      </div>
                    </td>

                    <td>
                      <div className="w-40 space-y-1.5">
                        <div className="flex justify-between items-end">
                          <span className="text-[10px] font-black text-slate-400 uppercase">
                            {n.opened} / {n.sent}
                          </span>
                          <span className="text-[10px] font-black text-indigo-600 tracking-tighter">
                            {openRate}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full shadow-[0_0_8px_#6366f1aa]"
                            style={{ width: `${openRate}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                        <Calendar size={13} className="text-slate-300" />{" "}
                        {n.date}
                      </div>
                    </td>

                    <td className="px-10 text-right">
                      <div className="inline-flex p-2 bg-slate-100 rounded-lg group-hover:bg-slate-900 group-hover:text-white transition-all">
                        <ChevronRight size={16} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* SIDE DRAWER (PREMIUM BLUR) */}
        {selectedNotification && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] transition-opacity"
              onClick={() => setSelectedNotification(null)}
            />
            <div className="relative w-full max-w-xl bg-white h-full shadow-[-20px_0_60px_rgba(0,0,0,0.05)] p-10 overflow-y-auto animate-in slide-in-from-right duration-300">
              <button
                onClick={() => setSelectedNotification(null)}
                className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-2xl transition-all"
              >
                <X size={20} />
              </button>

              <div className="space-y-10">
                <header className="space-y-2">
                  <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 w-fit">
                    <CheckCircle size={12} /> Execution Verified
                  </span>
                  <h2 className="text-3xl font-black text-slate-900">
                    {selectedNotification.title}
                  </h2>
                  <p className="text-sm font-bold text-slate-400">
                    Campaign ID: {selectedNotification.id}
                  </p>
                </header>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-slate-50 rounded-[2rem] space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Sent Payload
                    </p>
                    <p className="text-2xl font-black text-slate-900">
                      {selectedNotification.sent.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-6 bg-indigo-50 rounded-[2rem] space-y-1">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                      Active Opens
                    </p>
                    <p className="text-2xl font-black text-indigo-600">
                      {selectedNotification.opened.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2">
                    <BarChart3 size={16} className="text-indigo-500" /> Dispatch
                    Registry
                  </h3>
                  <div className="border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 border-b border-slate-100">
                        <tr className="text-[9px] font-black uppercase text-slate-400">
                          <th className="px-6 py-4">User Identity</th>
                          <th>Access Level</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {selectedNotification.recipients.map((r, i) => (
                          <tr key={i} className="hover:bg-slate-50/50">
                            <td className="px-6 py-4">
                              <p className="text-xs font-black text-slate-900">
                                {r.name}
                              </p>
                              <p className="text-[10px] font-bold text-slate-400 tracking-tighter">
                                {r.email}
                              </p>
                            </td>
                            <td>
                              <span className="text-[9px] font-black uppercase bg-white border border-slate-200 px-2 py-1 rounded-md">
                                {r.type}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationHistoryPage;

const notifications = [
  {
    id: "NTF-1001",
    title: "New Feature Release",
    audience: "Subscribed Users",
    channels: ["Email", "Push"],
    sent: 1200,
    opened: 850,
    status: "sent",
    date: "2026-03-04",
    recipients: [
      { name: "John Carter", email: "john@email.com", type: "Subscribed" },
      { name: "Sarah Smith", email: "sarah@email.com", type: "Subscribed" },
      { name: "David Lee", email: "david@email.com", type: "Subscribed" },
    ],
  },
  {
    id: "NTF-1002",
    title: "Maintenance Alert",
    audience: "All Users",
    channels: ["Push"],
    sent: 2400,
    opened: 1700,
    status: "sent",
    date: "2026-03-02",
    recipients: [
      { name: "Alice", email: "alice@email.com", type: "Free" },
      { name: "Bob", email: "bob@email.com", type: "Subscribed" },
    ],
  },
  {
    id: "NTF-1003",
    title: "Welcome Campaign",
    audience: "Free Users",
    channels: ["Email"],
    sent: 800,
    opened: 500,
    status: "sent",
    date: "2026-03-01",
    recipients: [
      { name: "Mark", email: "mark@email.com", type: "Free" },
      { name: "Steve", email: "steve@email.com", type: "Free" },
    ],
  },
];
