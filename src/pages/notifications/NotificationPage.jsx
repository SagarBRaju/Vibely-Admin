import { useState } from "react";
import {
  Send,
  Users,
  Mail,
  Smartphone,
  MessageCircle,
  Bell,
  Eye,
  Type,
  Layout,
  Sparkles,
  ChevronRight,
  Globe,
} from "lucide-react";

const audiences = [
  { id: "all", label: "All Users", description: "Global broadcast" },
  { id: "sub", label: "Subscribers", description: "Paid members only" },
  { id: "free", label: "Free Tier", description: "Conversion focus" },
  { id: "inactive", label: "Dormant", description: "Re-engagement" },
];

const channels = [
  { name: "Email", icon: Mail, color: "text-blue-500", bg: "bg-blue-50" },
  {
    name: "SMS",
    icon: Smartphone,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  { name: "Push", icon: Bell, color: "text-orange-500", bg: "bg-orange-50" },
];

const NotificationPage = () => {
  const [selectedAudience, setSelectedAudience] = useState("all");
  const [selectedChannels, setSelectedChannels] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const toggleChannel = (name) => {
    setSelectedChannels((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name],
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8 lg:p-14 antialiased selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-200">
                <Send size={24} strokeWidth={2.5} />
              </div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900 underline decoration-indigo-500/20 underline-offset-8">
                Dispatch <span className="text-slate-400">Hub</span>
              </h1>
            </div>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] ml-1">
              Omni-Channel Broadcast Protocol
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex -space-x-2 px-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"
                />
              ))}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-500 pr-4 tracking-widest">
              4.2k Active Listeners
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT: COMPOSER CONTROLS */}
          <div className="lg:col-span-7 space-y-8">
            {/* AUDIENCE SELECTOR */}
            <section className="space-y-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Globe size={14} /> 01. Targeting Profile
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {audiences.map((aud) => (
                  <button
                    key={aud.id}
                    onClick={() => setSelectedAudience(aud.id)}
                    className={`relative p-5 rounded-[1.5rem] text-left transition-all border-2 group ${
                      selectedAudience === aud.id
                        ? "bg-white border-indigo-600 shadow-xl shadow-indigo-100/50"
                        : "bg-white border-transparent hover:border-slate-200 shadow-sm"
                    }`}
                  >
                    <p
                      className={`text-sm font-black transition-colors ${selectedAudience === aud.id ? "text-indigo-600" : "text-slate-900"}`}
                    >
                      {aud.label}
                    </p>
                    <p className="text-[11px] font-bold text-slate-400">
                      {aud.description}
                    </p>
                    {selectedAudience === aud.id && (
                      <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* CHANNEL SELECTOR */}
            <section className="space-y-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Layout size={14} /> 02. Delivery Grid
              </h3>
              <div className="grid grid-cols-4 gap-4">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  const isActive = selectedChannels.includes(ch.name);
                  return (
                    <button
                      key={ch.name}
                      onClick={() => toggleChannel(ch.name)}
                      className={`flex flex-col items-center gap-3 p-5 rounded-[2rem] transition-all border-2 group ${
                        isActive
                          ? "bg-slate-900 border-slate-900 shadow-xl scale-105"
                          : "bg-white border-transparent hover:border-slate-200 shadow-sm"
                      }`}
                    >
                      <div
                        className={`p-3 rounded-xl transition-colors ${isActive ? "bg-white/10 text-white" : `${ch.bg} ${ch.color}`}`}
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className={`text-[10px] font-black uppercase tracking-tighter ${isActive ? "text-white" : "text-slate-600"}`}
                      >
                        {ch.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* MESSAGE COMPOSER */}
            <section className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Type size={14} /> 03. Content Architecture
              </h3>
              <div className="space-y-4">
                <input
                  placeholder="Subject or Alert Header..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-50 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/20 transition-all"
                />
                <textarea
                  placeholder="Detailed notification payload..."
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-50 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/20 transition-all resize-none"
                />
              </div>
              <div className="flex items-center gap-2 text-indigo-500">
                <Sparkles size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">
                  AI Content Optimization Available
                </span>
              </div>
            </section>
          </div>

          {/* RIGHT: LIVE PREVIEW MOCKUP */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="sticky top-10 w-full flex flex-col items-center space-y-8">
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Eye size={14} /> Device Rendering
              </h3>

              {/* IPHONE MOCKUP */}
              <div className="relative w-[300px] h-[600px] bg-slate-900 rounded-[3.5rem] border-[8px] border-slate-800 shadow-[0_50px_100px_rgba(0,0,0,0.1)] p-4 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-800 rounded-b-2xl z-20" />

                {/* PHONE SCREEN */}
                <div className="h-full w-full bg-gradient-to-b from-slate-400 to-slate-600 rounded-[2.5rem] p-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20" />

                  {/* NOTIFICATION CARD */}
                  <div className="relative z-10 animate-in slide-in-from-top duration-500">
                    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-4 shadow-xl border border-white/20">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 bg-indigo-600 rounded-md flex items-center justify-center text-[8px] text-white font-bold">
                          A
                        </div>
                        <span className="text-[10px] font-black text-slate-900 uppercase">
                          System App
                        </span>
                        <span className="text-[10px] text-slate-400 ml-auto font-bold">
                          Just now
                        </span>
                      </div>
                      <h4 className="text-[13px] font-black text-slate-900 truncate">
                        {title || "Your Title Here"}
                      </h4>
                      <p className="text-[12px] font-medium text-slate-600 leading-tight">
                        {message ||
                          "The notification message will wrap perfectly here for your preview..."}
                      </p>
                    </div>
                  </div>

                  {/* MOCK CLOCK */}
                  <div className="absolute bottom-10 left-0 w-full text-center">
                    <p className="text-white/60 text-[10px] font-black tracking-widest uppercase">
                      Slide to Open
                    </p>
                  </div>
                </div>
              </div>

              <button className="group flex items-center gap-4 bg-indigo-600 text-white pl-8 pr-4 py-5 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-indigo-200 hover:bg-slate-900 transition-all">
                Initialize Dispatch
                <div className="bg-white/20 p-2 rounded-full group-hover:translate-x-2 transition-transform">
                  <ChevronRight size={16} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationPage;
