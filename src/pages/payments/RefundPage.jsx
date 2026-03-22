import { useState, useMemo } from "react";
import {
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle,
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  Filter,
  MoreHorizontal,
  Mail,
  History,
  Scale,
} from "lucide-react";

const refundData = [
  {
    id: "REF-9321",
    user: "John Doe",
    email: "john@email.com",
    amount: 99.0,
    reason: "Duplicate Payment",
    status: "pending",
    date: "2026-03-05",
  },
  {
    id: "REF-9322",
    user: "Sarah Smith",
    email: "sarah@email.com",
    amount: 9.0,
    reason: "Subscription Cancelled",
    status: "approved",
    date: "2026-03-04",
  },
  {
    id: "REF-9323",
    user: "Michael Lee",
    email: "michael@email.com",
    amount: 99.0,
    reason: "Payment Issue",
    status: "rejected",
    date: "2026-03-03",
  },
];

const statusConfig = {
  pending: {
    color: "text-amber-600",
    bg: "bg-amber-50",
    glow: "shadow-[0_0_12px_-2px_#f59e0b44]",
    icon: AlertTriangle,
  },
  approved: {
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    glow: "shadow-[0_0_12px_-2px_#10b98144]",
    icon: CheckCircle,
  },
  rejected: {
    color: "text-rose-600",
    bg: "bg-rose-50",
    glow: "shadow-[0_0_12px_-2px_#f43f5e44]",
    icon: XCircle,
  },
};

const RefundPage = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    return refundData
      .filter((r) => r.user.toLowerCase().includes(search.toLowerCase()))
      .filter((r) => (filter === "all" ? true : r.status === filter));
  }, [search, filter]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8 lg:p-14 antialiased selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-900 rounded-2xl text-white shadow-xl">
                <Scale size={24} strokeWidth={2.5} />
              </div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900">
                Refund <span className="text-indigo-600">Protocol</span>
              </h1>
            </div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] ml-1">
              Capital Reconciliation & Dispute Resolution
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-indigo-500 transition-all shadow-sm active:scale-95">
              Policy Framework
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200">
              Manual Override
            </button>
          </div>
        </header>

        {/* RECONCILIATION STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              label: "Pending Review",
              val: "54",
              icon: AlertTriangle,
              color: "text-amber-500",
              bg: "bg-amber-50",
            },
            {
              label: "Approved Cycles",
              val: "38",
              icon: ShieldCheck,
              color: "text-emerald-500",
              bg: "bg-emerald-50",
            },
            {
              label: "Value Reversed",
              val: "$3,420",
              icon: DollarSign,
              color: "text-indigo-600",
              bg: "bg-indigo-50",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] relative overflow-hidden group"
            >
              <div
                className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} rounded-bl-[4rem] opacity-50 group-hover:scale-110 transition-transform`}
              />
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                  {stat.label}
                </p>
                <div className="flex items-center gap-4">
                  <h2 className="text-3xl font-black text-slate-900 leading-none">
                    {stat.val}
                  </h2>
                  <stat.icon size={20} className={stat.color} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEARCH & FILTRATION */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex bg-white p-1.5 rounded-[1.5rem] border border-slate-100 shadow-sm w-full lg:w-auto">
            {["all", "pending", "approved", "rejected"].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`flex-1 lg:flex-none px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === s
                    ? "bg-slate-900 text-white shadow-lg"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-[380px] group">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"
              size={18}
            />
            <input
              placeholder="Filter by Beneficiary Name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-100 rounded-[1.5rem] pl-14 pr-6 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/20 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* LEDGER TABLE */}
        <div className="bg-white border border-slate-100 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.025)] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="py-6 px-10 text-left">Request Identity</th>
                <th className="text-left">Beneficiary</th>
                <th className="text-left">Adjustment</th>
                <th className="text-left">Justification</th>
                <th className="text-left">Lifecycle</th>
                <th className="py-6 px-10 text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((refund) => (
                <tr
                  key={refund.id}
                  className="group hover:bg-slate-50/50 transition-all cursor-default"
                >
                  <td className="py-6 px-10">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 group-hover:scale-125 transition-transform" />
                      <span className="text-[11px] font-mono font-bold text-slate-500 group-hover:text-slate-900 transition-colors uppercase tracking-tighter">
                        {refund.id}
                      </span>
                    </div>
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-colors uppercase">
                        {refund.user.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 leading-tight">
                          {refund.user}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                          <Mail size={10} /> {refund.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-slate-900">
                        ${refund.amount.toFixed(2)}
                      </span>
                      <span className="text-[9px] font-black text-indigo-500 uppercase tracking-tighter">
                        Credit Memo
                      </span>
                    </div>
                  </td>

                  <td>
                    <span className="text-[11px] font-bold text-slate-500 italic max-w-[150px] block truncate">
                      "{refund.reason}"
                    </span>
                  </td>

                  <td>
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${statusConfig[refund.status].bg} ${statusConfig[refund.status].color} ${statusConfig[refund.status].glow}`}
                    >
                      <div className="w-1 h-1 rounded-full bg-current" />
                      {refund.status}
                    </div>
                  </td>

                  <td className="py-6 px-10 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                      <button className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all hover:rotate-12">
                        <CheckCircle size={18} />
                      </button>
                      <button className="p-2.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-600 hover:text-white transition-all hover:-rotate-12">
                        <XCircle size={18} />
                      </button>
                      <button className="p-2.5 bg-slate-100 text-slate-400 rounded-xl hover:bg-slate-900 hover:text-white transition-all">
                        <History size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="p-32 text-center">
              <div className="inline-flex p-8 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200 mb-6">
                <Search size={40} className="text-slate-200" />
              </div>
              <p className="text-sm font-black text-slate-300 uppercase tracking-[0.4em]">
                No Request History Found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RefundPage;
