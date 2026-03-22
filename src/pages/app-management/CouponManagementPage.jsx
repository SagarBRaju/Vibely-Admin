import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  TicketPercent,
  AlertTriangle,
  Calendar,
  Users,
  Zap,
  X,
  ArrowRight,
  Copy,
} from "lucide-react";

const initialCoupons = [
  {
    id: 1,
    code: "WELCOME50",
    type: "Percentage",
    discount: 50,
    expiry: "2026-12-31",
    limit: 100,
    used: 42,
    status: "active",
  },
  {
    id: 2,
    code: "FLAT100",
    type: "Flat",
    discount: 100,
    expiry: "2026-06-30",
    limit: 50,
    used: 50,
    status: "inactive",
  },
];

const CouponManagementPage = () => {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({
    code: "",
    type: "Percentage",
    discount: "",
    expiry: "",
    limit: "",
    status: "active",
  });

  const openAdd = () => {
    setEditMode(false);
    setForm({
      code: "",
      type: "Percentage",
      discount: "",
      expiry: "",
      limit: "",
      status: "active",
    });
    setShowForm(true);
  };

  const openEdit = (coupon) => {
    setEditMode(true);
    setForm(coupon);
    setShowForm(true);
  };

  const saveCoupon = () => {
    if (!form.code || !form.discount) return;
    if (editMode) {
      setCoupons(coupons.map((c) => (c.id === form.id ? form : c)));
    } else {
      setCoupons([...coupons, { ...form, id: Date.now(), used: 0 }]);
    }
    setShowForm(false);
  };

  const toggleStatus = (id) => {
    setCoupons(
      coupons.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "active" ? "inactive" : "active" }
          : c,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] p-8 lg:p-14 antialiased">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 italic">
              OFFER<span className="text-indigo-600">ENGINE</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-1">
              Promotion & Incentive Infrastructure
            </p>
          </div>
          <button
            onClick={openAdd}
            className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200"
          >
            <Plus size={16} strokeWidth={3} />
            Generate Voucher
          </button>
        </header>

        {/* VOUCHER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {coupons.map((coupon) => (
            <div
              key={coupon.id}
              className={`relative flex bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden group hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-500 ${coupon.status === "inactive" ? "opacity-70 grayscale" : ""}`}
            >
              {/* LEFT TICKET SECTION (THE DISCOUNT) */}
              <div className="bg-slate-900 p-8 w-48 flex flex-col justify-center items-center text-white relative">
                <div className="absolute -right-3 top-0 bottom-0 flex flex-col justify-around py-2 z-10">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-[#FDFDFF]"
                    />
                  ))}
                </div>
                <Zap size={20} className="mb-4 text-indigo-400 animate-pulse" />
                <span className="text-4xl font-black">
                  {coupon.type === "Percentage"
                    ? `${coupon.discount}%`
                    : `₹${coupon.discount}`}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-60">
                  Discount
                </span>
              </div>

              {/* RIGHT CONTENT SECTION */}
              <div className="flex-1 p-8 pl-12 flex flex-col justify-between bg-white">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {coupon.code}
                      </h3>
                      <button className="text-slate-300 hover:text-indigo-500">
                        <Copy size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} /> Exp: {coupon.expiry}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users size={12} /> {coupon.used}/{coupon.limit} Used
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEdit(coupon)}
                      className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => setConfirmDelete(coupon)}
                      className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* PROGRESS BAR */}
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <span>Redemption Progress</span>
                    <span>
                      {Math.round((coupon.used / coupon.limit) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-1000 ${coupon.status === "active" ? "bg-indigo-500" : "bg-slate-300"}`}
                      style={{
                        width: `${(coupon.used / coupon.limit) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <button
                    onClick={() => toggleStatus(coupon.id)}
                    className={`text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 ${coupon.status === "active" ? "text-emerald-500" : "text-slate-400"}`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${coupon.status === "active" ? "bg-emerald-500 animate-pulse" : "bg-slate-300"}`}
                    />
                    Status: {coupon.status}
                  </button>
                  <ArrowRight
                    size={16}
                    className="text-slate-200 group-hover:text-indigo-500 group-hover:translate-x-2 transition-all"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL / DRAWER FOR CREATE/EDIT */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
              onClick={() => setShowForm(false)}
            />
            <div className="relative w-full max-w-xl bg-white h-full shadow-2xl p-12 overflow-y-auto animate-in slide-in-from-right duration-500">
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-2xl"
              >
                <X size={20} />
              </button>

              <div className="space-y-12">
                <header>
                  <h2 className="text-4xl font-black text-slate-900">
                    {editMode ? "Modify" : "Craft"} Voucher
                  </h2>
                  <p className="text-sm font-bold text-slate-400 mt-2">
                    Configure discount logic and redemption constraints.
                  </p>
                </header>

                <div className="grid grid-cols-2 gap-8">
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Voucher Code
                    </label>
                    <input
                      value={form.code}
                      onChange={(e) =>
                        setForm({ ...form, code: e.target.value.toUpperCase() })
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-lg font-black tracking-widest focus:ring-4 focus:ring-indigo-500/10 transition-all uppercase"
                      placeholder="SUMMER2026"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Incentive Type
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all appearance-none"
                    >
                      <option>Percentage</option>
                      <option>Flat</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Discount Value
                    </label>
                    <input
                      type="number"
                      value={form.discount}
                      onChange={(e) =>
                        setForm({ ...form, discount: e.target.value })
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Expiry Protocol
                    </label>
                    <input
                      type="date"
                      value={form.expiry}
                      onChange={(e) =>
                        setForm({ ...form, expiry: e.target.value })
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all text-slate-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                      Usage Ceiling
                    </label>
                    <input
                      type="number"
                      value={form.limit}
                      onChange={(e) =>
                        setForm({ ...form, limit: e.target.value })
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                  </div>
                </div>

                <button
                  onClick={saveCoupon}
                  className="w-full py-6 bg-slate-900 text-white rounded-[2rem] text-xs font-black uppercase tracking-widest shadow-2xl shadow-indigo-200 hover:bg-indigo-600 transition-all"
                >
                  Commit Logic
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DELETE MODAL */}
        {confirmDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
            <div className="relative bg-white rounded-[3rem] p-12 max-w-sm w-full text-center space-y-8 shadow-2xl animate-in zoom-in-95">
              <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle size={48} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900 leading-none">
                  Destroy Coupon?
                </h3>
                <p className="text-sm font-bold text-slate-400 italic">
                  Code: {confirmDelete.code}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setCoupons(
                      coupons.filter((c) => c.id !== confirmDelete.id),
                    );
                    setConfirmDelete(null);
                  }}
                  className="w-full py-5 bg-red-600 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-100"
                >
                  Confirm Deletion
                </button>
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="w-full py-5 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-600"
                >
                  Abort Action
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CouponManagementPage;
