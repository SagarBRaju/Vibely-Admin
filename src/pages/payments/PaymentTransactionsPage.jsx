import { useState, useMemo } from "react";
import {
  Search,
  Download,
  CreditCard,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight,
  Filter,
  DollarSign,
} from "lucide-react";

const transactionsData = [
  {
    id: "TXN982134",
    user: "John Doe",
    email: "john@email.com",
    plan: "Pro Plan",
    amount: 99.0,
    status: "success",
    date: "2026-03-05",
    time: "14:20",
  },
  {
    id: "TXN982135",
    user: "Sarah Smith",
    email: "sarah@email.com",
    plan: "Basic Plan",
    amount: 9.0,
    status: "pending",
    date: "2026-03-05",
    time: "11:05",
  },
  {
    id: "TXN982136",
    user: "Michael Lee",
    email: "michael@email.com",
    plan: "Pro Plan",
    amount: 99.0,
    status: "failed",
    date: "2026-03-04",
    time: "09:45",
  },
];

const statusConfig = {
  success: {
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    glow: "shadow-[0_0_12px_-2px_#10b98133]",
    icon: CheckCircle,
  },
  failed: {
    color: "text-rose-600",
    bg: "bg-rose-50",
    glow: "shadow-[0_0_12px_-2px_#f43f5e33]",
    icon: XCircle,
  },
  pending: {
    color: "text-amber-600",
    bg: "bg-amber-50",
    glow: "shadow-[0_0_12px_-2px_#f59e0b33]",
    icon: Clock,
  },
};

const PaymentTransactionsPage = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    return transactionsData
      .filter((t) => t.user.toLowerCase().includes(search.toLowerCase()))
      .filter((t) =>
        statusFilter === "all" ? true : t.status === statusFilter,
      );
  }, [search, statusFilter]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8 lg:p-14 antialiased selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-200">
                <ShieldCheck size={24} strokeWidth={2.5} />
              </div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900">
                Financial Ledger
              </h1>
            </div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] ml-1">
              Secure Transaction Monitoring System
            </p>
          </div>

          <button className="flex items-center gap-3 bg-white border border-slate-200 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-indigo-500 transition-all shadow-sm active:scale-95 group">
            <Download
              size={16}
              className="group-hover:-translate-y-1 transition-transform"
            />
            Provision Audit Log
          </button>
        </header>

        {/* REVENUE TELEMETRY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              label: "Gross Revenue",
              val: "$54,200",
              trend: "+12.4%",
              icon: DollarSign,
              color: "bg-indigo-600 text-white",
            },
            {
              label: "Successful Cleared",
              val: "1,320",
              trend: "0.4%",
              icon: CheckCircle,
              color: "bg-white text-emerald-600",
            },
            {
              label: "Disputed / Failed",
              val: "42",
              trend: "-2.1%",
              icon: XCircle,
              color: "bg-white text-rose-500",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className={`p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)] flex items-center justify-between ${stat.color === "white" ? "bg-white" : stat.color}`}
            >
              <div>
                <p
                  className={`text-[10px] font-black uppercase tracking-widest mb-2 ${stat.color.includes("white") ? "text-slate-400" : "text-indigo-100"}`}
                >
                  {stat.label}
                </p>
                <div className="flex items-end gap-3">
                  <h2 className="text-3xl font-black leading-none tracking-tight">
                    {stat.val}
                  </h2>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${stat.color.includes("white") ? "bg-slate-50 text-slate-500" : "bg-white/20 text-white"}`}
                  >
                    {stat.trend}
                  </span>
                </div>
              </div>
              <stat.icon size={28} opacity={0.5} />
            </div>
          ))}
        </div>

        {/* NAVIGATION & QUERY BAR */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex bg-white p-1.5 rounded-[1.5rem] border border-slate-100 shadow-sm w-full lg:w-auto overflow-x-auto">
            {["all", "success", "pending", "failed"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  statusFilter === s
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
              placeholder="Query Identity or TXID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-100 rounded-[1.5rem] pl-14 pr-6 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/20 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* DATA TABLE */}
        <div className="bg-white border border-slate-100 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.025)] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="py-6 px-10 text-left">
                  Internal Transaction ID
                </th>
                <th className="text-left">Beneficiary</th>
                <th className="text-left">Service Plan</th>
                <th className="text-left">Settlement</th>
                <th className="text-left">Compliance</th>
                <th className="py-6 px-10 text-right">Records</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((txn) => (
                <tr
                  key={txn.id}
                  className="group hover:bg-slate-50/50 transition-all cursor-default"
                >
                  <td className="py-6 px-10">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <CreditCard size={14} />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-slate-500 group-hover:text-slate-900 transition-colors uppercase tracking-tighter">
                        {txn.id}
                      </span>
                    </div>
                  </td>

                  <td>
                    <div>
                      <p className="text-sm font-black text-slate-900">
                        {txn.user}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 tracking-tight">
                        {txn.email}
                      </p>
                    </div>
                  </td>

                  <td>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                      {txn.plan}
                    </span>
                  </td>

                  <td>
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-slate-900">
                        ${txn.amount.toFixed(2)}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter italic">
                        USD Settlement
                      </span>
                    </div>
                  </td>

                  <td>
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${statusConfig[txn.status].bg} ${statusConfig[txn.status].color} ${statusConfig[txn.status].glow}`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor]" />
                      {txn.status}
                    </div>
                  </td>

                  <td className="py-6 px-10 text-right">
                    <div className="flex flex-col items-end opacity-60 group-hover:opacity-100 transition-opacity">
                      <p className="text-xs font-black text-slate-700">
                        {txn.date}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400">
                        {txn.time} UTC
                      </p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="p-32 text-center">
              <div className="inline-flex p-6 bg-slate-50 rounded-[2.5rem] mb-6 border border-dashed border-slate-200">
                <Filter size={32} className="text-slate-200" />
              </div>
              <p className="text-sm font-black text-slate-300 uppercase tracking-[0.3em]">
                No Transactions Resolve
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentTransactionsPage;
