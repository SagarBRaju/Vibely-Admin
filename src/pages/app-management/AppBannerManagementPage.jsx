import { useState } from "react";
import {
  Upload,
  Trash2,
  Image as ImageIcon,
  AlertTriangle,
  Plus,
  X,
  Eye,
  CheckCircle2,
  CloudUpload,
  MoreVertical,
} from "lucide-react";

const initialBanners = [
  {
    id: 1,
    title: "Summer Essentials Collection",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80",
    status: "active",
    clicks: 1240,
  },
  {
    id: 2,
    title: "Exclusive Premium Membership",
    image:
      "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=800&q=80",
    status: "inactive",
    clicks: 850,
  },
];

const AppBannerManagementPage = () => {
  const [banners, setBanners] = useState(initialBanners);
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ title: "", image: "" });
  const [preview, setPreview] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
    setForm({ ...form, image: imageUrl });
  };

  const addBanner = () => {
    if (!form.title || !form.image) return;
    const banner = {
      id: Date.now(),
      ...form,
      status: "active",
      clicks: 0,
    };
    setBanners([banner, ...banners]);
    setForm({ title: "", image: "" });
    setPreview(null);
    setShowForm(false);
  };

  const toggleStatus = (id) => {
    setBanners(
      banners.map((b) =>
        b.id === id
          ? { ...b, status: b.status === "active" ? "inactive" : "active" }
          : b,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8 lg:p-12 antialiased">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              Visual <span className="text-indigo-600">Assets</span>
            </h1>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] ml-1">
              Mobile Application Banner Deployment
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-[2rem] text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200"
          >
            <Plus size={16} strokeWidth={3} />
            Create Campaign
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="group relative bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                <button
                  onClick={() => toggleStatus(banner.id)}
                  className={`absolute top-5 left-5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border ${
                    banner.status === "active"
                      ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-100"
                      : "bg-slate-900/40 border-slate-400/50 text-slate-200"
                  }`}
                >
                  {banner.status}
                </button>
              </div>

              <div className="p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
                    {banner.title}
                  </h3>
                  <button
                    onClick={() => setConfirmDelete(banner)}
                    className="text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-6 pt-2 border-t border-slate-50">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Total Engagement
                    </p>
                    <p className="text-xl font-black text-slate-900">
                      {banner.clicks.toLocaleString()}
                    </p>
                  </div>
                  <div className="ml-auto flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
              onClick={() => setShowForm(false)}
            />
            <div className="relative bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
              <div className="flex-1 p-10 lg:p-14 space-y-8">
                <header className="space-y-2">
                  <h2 className="text-3xl font-black text-slate-900 leading-none">
                    New Asset
                  </h2>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                    Metadata Definition
                  </p>
                </header>

                <div className="space-y-6">
                  <div className="group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">
                      Campaign Title
                    </label>
                    <input
                      placeholder="e.g. Winter Flash Sale 2026"
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      className="mt-2 w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">
                      Media Source
                    </label>
                    <label className="flex flex-col items-center justify-center w-full h-40 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] cursor-pointer hover:bg-slate-100 hover:border-indigo-300 transition-all">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <CloudUpload className="text-indigo-500 mb-2" size={32} />
                      <span className="text-xs font-black uppercase tracking-widest text-slate-500">
                        Inject Asset File
                      </span>
                      <span className="text-[9px] text-slate-400 mt-1 font-bold">
                        1200 x 480 recommended
                      </span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex-1 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    Abort
                  </button>
                  <button
                    onClick={addBanner}
                    className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                  >
                    Store Asset
                  </button>
                </div>
              </div>

              <div className="hidden md:flex flex-1 bg-slate-50 p-10 lg:p-14 items-center justify-center border-l border-slate-100">
                <div className="w-full max-w-[280px] h-[520px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl relative p-3">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-800 rounded-b-2xl z-20" />

                  <div className="h-full w-full bg-white rounded-[2rem] overflow-hidden">
                    <header className="p-4 flex items-center justify-between border-b border-slate-50">
                      <div className="w-8 h-8 rounded-full bg-slate-100" />
                      <div className="w-16 h-2 bg-slate-100 rounded-full" />
                    </header>

                    <div className="p-4 space-y-4">
                      {/* THE PREVIEW BANNER */}
                      <div className="relative w-full h-32 bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center">
                        {preview ? (
                          <img
                            src={preview}
                            className="w-full h-full object-cover animate-in fade-in zoom-in duration-500"
                          />
                        ) : (
                          <ImageIcon size={32} className="text-slate-200" />
                        )}
                        <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg">
                          <p className="text-[8px] text-white font-bold tracking-tight uppercase max-w-[80px] truncate">
                            {form.title || "Untitled Campaign"}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="w-full h-2 bg-slate-100 rounded-full" />
                        <div className="w-3/4 h-2 bg-slate-50 rounded-full" />
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-20 bg-slate-50 rounded-xl" />
                          <div className="h-20 bg-slate-50 rounded-xl" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {confirmDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center space-y-6 shadow-2xl scale-in-center">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle size={40} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  Erase Asset?
                </h3>
                <p className="text-sm font-bold text-slate-400 mt-2 italic tracking-tight italic">
                  "{confirmDelete.title}" will be permanently removed from all
                  nodes.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setBanners(
                      banners.filter((b) => b.id !== confirmDelete.id),
                    );
                    setConfirmDelete(null);
                  }}
                  className="w-full py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-100 hover:bg-red-700 transition-all"
                >
                  Confirm Termination
                </button>
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="w-full py-4 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-600 transition-colors"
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

export default AppBannerManagementPage;
