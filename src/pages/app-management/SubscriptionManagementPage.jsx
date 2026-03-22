import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  AlertTriangle,
  Users,
  DollarSign,
  Check,
  Layers,
  ArrowRight,
  X,
} from "lucide-react";

const initialSubscriptions = [
  {
    id: 1,
    name: "Starter",
    price: 9,
    duration: "Monthly",
    users: 120,
    features: ["Basic Analytics", "5 Projects"],
  },
  {
    id: 2,
    name: "Enterprise",
    price: 99,
    duration: "Yearly",
    users: 30,
    features: ["AI Insights", "Unlimited Projects", "24/7 Support"],
  },
];

const SubscriptionManagementPage = () => {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [tab, setTab] = useState("Monthly");
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    duration: "Monthly",
  });

  const filtered = subscriptions.filter((s) => s.duration === tab);

  const openAdd = () => {
    setEditMode(false);
    setForm({ name: "", price: "", duration: tab });
    setShowForm(true);
  };

  const openEdit = (sub) => {
    setEditMode(true);
    setForm(sub);
    setShowForm(true);
  };

  const saveSubscription = () => {
    if (!form.name || !form.price) return;
    if (editMode) {
      setSubscriptions(subscriptions.map((s) => (s.id === form.id ? form : s)));
    } else {
      setSubscriptions([
        ...subscriptions,
        { ...form, id: Date.now(), users: 0 },
      ]);
    }
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8 lg:p-14 antialiased selection:bg-indigo-100">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              Plan <span className="text-indigo-600">Architect</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">
              Tier Strategy & Monetization Control
            </p>
          </div>
          <button
            onClick={openAdd}
            className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200"
          >
            <Plus size={16} strokeWidth={3} />
            Initialize New Plan
          </button>
        </header>

        {/* PREMIUM SLIDING TOGGLE */}
        <div className="flex justify-center">
          <div className="bg-slate-200/50 p-1.5 rounded-[2rem] flex items-center gap-1">
            {["Monthly", "Yearly"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-10 py-3 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest transition-all ${
                  tab === t
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* VISUAL PLAN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((sub) => (
            <div
              key={sub.id}
              className="relative bg-white border border-slate-100 p-8 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] group hover:shadow-[0_40px_80px_rgba(0,0,0,0.05)] transition-all flex flex-col"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-3xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Layers size={24} />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openEdit(sub)}
                    className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-indigo-600"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => setConfirmDelete(sub)}
                    className="p-2 hover:bg-red-50 rounded-xl text-slate-400 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-1">
                {sub.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-slate-900">
                  ${sub.price}
                </span>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                  / {sub.duration === "Monthly" ? "mo" : "yr"}
                </span>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                <div className="flex items-center gap-3 text-slate-500 font-bold text-sm">
                  <Users size={16} className="text-indigo-500" />
                  {sub.users} Active Users
                </div>
                <div className="h-px bg-slate-50 w-full" />
                {["Core Features", "Update Access"].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-3 text-xs font-bold text-slate-400"
                  >
                    <Check size={14} className="text-emerald-500" /> {f}
                  </div>
                ))}
              </div>

              <button className="w-full py-4 bg-slate-50 text-slate-900 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors flex items-center justify-center gap-2">
                View Subscribers <ArrowRight size={14} />
              </button>
            </div>
          ))}

          {/* EMPTY STATE / ADD SLOT */}
          {filtered.length < 3 && (
            <button
              onClick={openAdd}
              className="border-4 border-dashed border-slate-100 rounded-[3rem] flex flex-col items-center justify-center p-8 text-slate-300 hover:border-indigo-200 hover:text-indigo-300 transition-all min-h-[400px]"
            >
              <div className="p-6 bg-slate-50 rounded-full mb-4">
                <Plus size={32} />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.3em]">
                Expand Fleet
              </span>
            </button>
          )}
        </div>

        {/* MODERN MODAL (DRAWER STYLE) */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm"
              onClick={() => setShowForm(false)}
            />
            <div className="relative w-full max-w-lg bg-white h-full shadow-2xl p-12 overflow-y-auto animate-in slide-in-from-right duration-300">
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-2xl"
              >
                <X size={20} />
              </button>

              <div className="space-y-10">
                <header>
                  <h2 className="text-3xl font-black text-slate-900">
                    {editMode ? "Refine" : "Forge"} Plan
                  </h2>
                  <p className="text-sm font-bold text-slate-400 mt-2">
                    Adjust financial and accessibility parameters.
                  </p>
                </header>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Plan Designation
                    </label>
                    <input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      placeholder="e.g. Professional"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Price Point ($)
                    </label>
                    <input
                      type="number"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                  </div>
                </div>

                <button
                  onClick={saveSubscription}
                  className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  Confirm Strategy
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DELETE CONFIRMATION */}
        {confirmDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              onClick={() => setConfirmDelete(null)}
            />
            <div className="relative bg-white rounded-[3rem] p-10 max-w-sm w-full text-center space-y-6 shadow-2xl">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle size={40} />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  Decommission Plan?
                </h3>
                <p className="text-sm font-bold text-slate-400 mt-2 italic">
                  "{confirmDelete.name}" will be permanently removed.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() =>
                    setSubscriptions(
                      subscriptions.filter((s) => s.id !== confirmDelete.id),
                    ) || setConfirmDelete(null)
                  }
                  className="w-full py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-100"
                >
                  Terminate
                </button>
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="w-full py-4 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionManagementPage;
