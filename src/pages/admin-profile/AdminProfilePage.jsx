import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Shield,
  Activity,
  CheckCircle2,
  Clock,
  KeyRound,
  ChevronRight,
  Globe,
  Fingerprint,
  Bell,
  Zap,
  ShieldCheck,
  History,
  Laptop,
  Lock,
  ArrowUpRight,
} from "lucide-react";

// --- ATOMIC COMPONENTS ---

const PremiumBadge = ({ children, status = "active" }) => (
  <div className="flex items-center gap-2 px-4 py-1.5 bg-white/80 backdrop-blur-md border border-slate-200/50 rounded-full shadow-sm">
    <div
      className={`w-1.5 h-1.5 rounded-full animate-pulse ${status === "active" ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-slate-300"}`}
    />
    <span className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-600">
      {children}
    </span>
  </div>
);

const SectionHeader = ({ title, subtitle, icon: Icon }) => (
  <div className="flex items-center gap-5 mb-12">
    <div className="w-14 h-14 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-slate-200">
      <Icon size={24} strokeWidth={2} />
    </div>
    <div>
      <h2 className="text-2xl font-black tracking-tight text-slate-900 leading-tight">
        {title}
      </h2>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500/80">
        {subtitle}
      </p>
    </div>
  </div>
);

const FormField = ({ icon: Icon, label, ...props }) => (
  <div className="space-y-3 group/field">
    <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 ml-1 group-focus-within/field:text-indigo-600 transition-colors duration-300">
      {label}
    </label>
    <div className="relative flex items-center bg-slate-50 border border-slate-100 rounded-2xl px-5 py-5 transition-all duration-500 hover:bg-white hover:border-slate-200 focus-within:bg-white focus-within:ring-[8px] focus-within:ring-indigo-500/5 focus-within:border-indigo-500/40">
      <Icon
        size={18}
        className="text-slate-300 group-focus-within/field:text-indigo-500 transition-colors mr-4"
      />
      <input
        {...props}
        className="w-full text-sm font-bold outline-none bg-transparent text-slate-700 placeholder:text-slate-300"
      />
    </div>
  </div>
);

const UserProfilePage = () => {
  const [tab, setTab] = useState("profile");
  const [form, setForm] = useState({
    name: "Alex Sterling",
    email: "alex@workspace.io",
    phone: "+1 (555) 000-1234",
    location: "San Francisco, GMT-8",
  });

  return (
    <div className="min-h-screen bg-[#FDFDFE] p-6 lg:p-20 antialiased selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 mb-20 bg-white/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="relative group/avatar">
              <div className="w-32 h-32 rounded-[3.5rem] bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-900 p-1.5 shadow-2xl transition-transform duration-700 group-hover/avatar:rotate-6">
                <div className="w-full h-full rounded-[3.2rem] bg-white flex items-center justify-center text-4xl font-black text-slate-900 border-4 border-white overflow-hidden">
                  {form.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              </div>
              <button className="absolute -bottom-2 -right-2 bg-slate-900 text-white p-3.5 rounded-2xl shadow-2xl border-4 border-white hover:bg-indigo-600 hover:scale-110 transition-all duration-300">
                <Camera size={18} />
              </button>
            </div>

            <div className="text-center md:text-left space-y-3">
              <h1 className="text-5xl font-black tracking-tighter text-slate-900">
                {form.name}
              </h1>
              <p className="text-sm font-bold text-slate-400 flex items-center justify-center md:justify-start gap-2">
                <Globe size={14} className="text-indigo-500" /> Admin User
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full lg:w-auto">
            <button className="flex-1 lg:flex-none flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.2em] hover:bg-indigo-600 hover:-translate-y-1 active:translate-y-0 transition-all shadow-2xl shadow-slate-200">
              <Zap size={18} /> Sync Metadata
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <aside className="lg:col-span-3">
            <nav className="sticky top-10 flex flex-col gap-2">
              {[
                {
                  id: "profile",
                  label: "My Profile",
                  icon: Fingerprint,
                },
                { id: "security", label: "Credentials", icon: Lock },
                { id: "activity", label: "My Logs", icon: History },
                { id: "notifications", label: "My Notifications", icon: Bell },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex items-center justify-between px-8 py-5 rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.15em] transition-all group
                  ${
                    tab === t.id
                      ? "bg-white text-indigo-600 shadow-xl shadow-indigo-100/40 border border-indigo-50"
                      : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <t.icon
                      size={20}
                      strokeWidth={tab === t.id ? 2.5 : 2}
                      className={
                        tab === t.id
                          ? "text-indigo-600"
                          : "text-slate-300 group-hover:text-slate-500"
                      }
                    />
                    {t.label}
                  </div>
                  {tab === t.id && <ChevronRight size={14} />}
                </button>
              ))}
            </nav>
          </aside>

          <main className="lg:col-span-9">
            {tab === "profile" && (
              <div className="bg-white border border-slate-100/80 p-12 rounded-[3.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.02)] transition-all duration-700">
                <SectionHeader
                  title="Profile Details"
                  subtitle="Core Personal Data Points"
                  icon={User}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <FormField
                    icon={User}
                    label="User Name"
                    name="name"
                    value={form.name}
                  />
                  <FormField
                    icon={Mail}
                    label=" Email"
                    name="email"
                    value={form.email}
                  />
                  <FormField
                    icon={Phone}
                    label="Phone"
                    name="phone"
                    value={form.phone}
                  />
                  <FormField
                    icon={MapPin}
                    label="Location"
                    name="location"
                    value={form.location}
                  />
                </div>

                <div className="mt-16 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center justify-between group cursor-help">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-500 shadow-sm">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-800">
                        Verification Status
                      </h4>
                      <p className="text-xs font-bold text-slate-400">
                        Approved by Super at 10:00 Am
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-slate-300 group-hover:text-indigo-500 transition-colors"
                  />
                </div>
              </div>
            )}

            {tab === "security" && (
              <div className="bg-white border border-slate-100/80 p-12 rounded-[3.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.02)]">
                <SectionHeader
                  title="My Credentials"
                  subtitle="Credential Management & Rotation"
                  icon={Shield}
                />
                <div className="max-w-xl space-y-8">
                  <FormField
                    icon={KeyRound}
                    type="password"
                    label="Current Password"
                    placeholder="••••••••"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      icon={Lock}
                      type="password"
                      label="New Password"
                      placeholder="••••••••"
                    />
                    <FormField
                      icon={CheckCircle2}
                      type="password"
                      label="Validate Password"
                      placeholder="••••••••"
                    />
                  </div>
                  <button className="w-full md:w-auto bg-slate-900 text-white px-12 py-5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.2em] hover:bg-indigo-600 transition-all">
                    Update Credentials
                  </button>
                </div>
              </div>
            )}

            {tab === "activity" && (
              <div className="bg-white border border-slate-100/80 p-12 rounded-[3.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between mb-16">
                  <SectionHeader
                    title="My Activity Logs"
                    subtitle="Real-time System Audit Log"
                    icon={Activity}
                  />
                  <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors flex items-center gap-2">
                    <History size={14} /> Export Archive
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      event: "Terminal Access: San Francisco",
                      time: "02m ago",
                      device: "Workstation Terminal v14",
                      icon: Laptop,
                      status: "secure",
                    },
                    {
                      event: "Encryption Keys Rotated",
                      time: "04h ago",
                      device: "Automated Protocol",
                      icon: KeyRound,
                      status: "system",
                    },
                    {
                      event: "Inbound Relay Verified",
                      time: "12h ago",
                      device: "Mobile Node (iOS)",
                      icon: Activity,
                      status: "secure",
                    },
                  ].map((log, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-6 rounded-[2rem] border border-slate-50 hover:bg-slate-50/50 hover:border-slate-100 transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-indigo-600 shadow-sm transition-colors">
                          <log.icon size={20} />
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-slate-800">
                            {log.event}
                          </h4>
                          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">
                            {log.device}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-300 uppercase">
                          {log.time}
                        </p>
                        <div
                          className={`mt-1 text-[9px] font-black uppercase px-2 py-0.5 rounded-md inline-block ${log.status === "secure" ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"}`}
                        >
                          {log.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
