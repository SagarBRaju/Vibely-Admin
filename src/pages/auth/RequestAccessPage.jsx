import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  UserPlus,
  Mail,
  ArrowLeft,
  CheckCircle2,
  Send,
  Info,
  Loader2,
  ShieldCheck,
  Check,
  Globe,
} from "lucide-react";

export default function RequestAccessPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email || "");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleRequest = async () => {
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setError("Invalid email address");

    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1500)); // API Placeholder
      setSuccess(true);
    } catch {
      setError("Request failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans overflow-hidden">
      {/* LEFT SECTION: Brand & Onboarding Context */}
      <div className="hidden md:flex md:w-[45%] bg-slate-900 relative items-center justify-center p-12 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-md">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-10 border border-white/10 shadow-2xl">
            <UserPlus className="text-white" size={32} />
          </div>

          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tighter mb-6 uppercase italic">
            Join the <br />
            <span className="text-indigo-400">CORE NETWORK.</span>
          </h1>

          <p className="text-slate-400 text-lg font-medium leading-relaxed mb-12">
            Access to this environment is restricted. Submit your credentials
            for administrative clearance and verification.
          </p>

          <div className="space-y-6">
            {[
              "Verified Professional Access",
              "Instant Role Assignment",
              "System-Wide Audit Logging",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                  <Check
                    className="text-indigo-400"
                    size={14}
                    strokeWidth={3}
                  />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.2em]">
                  {text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-10 border-t border-white/5 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center"
                >
                  <div className="w-full h-full rounded-full bg-slate-700 animate-pulse" />
                </div>
              ))}
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Trusted by 500+ Engineers
            </p>
          </div>
        </div>

        {/* Decorative Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* RIGHT SECTION: The Action Area */}
      <div className="flex-1 flex items-center justify-center p-8 bg-[#F8FAFC]">
        <div className="w-full max-w-[460px] animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 md:p-12 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.06)]">
            {success ? (
              <div className="text-center py-6">
                <div className="w-24 h-24 bg-emerald-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-emerald-100">
                  <CheckCircle2 className="text-emerald-500" size={48} />
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter uppercase italic">
                  REQUEST SENT
                </h2>
                <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">
                  An administrator will review your request and contact you via{" "}
                  <span className="text-slate-900 font-bold underline decoration-indigo-500 underline-offset-4">
                    {email}
                  </span>
                  .
                </p>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full bg-slate-900 hover:bg-black text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-slate-200"
                >
                  Return to Dashboard
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                <header>
                  <div className="flex items-center gap-2 text-indigo-600 mb-2">
                    <Globe size={18} className="animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                      Access Protocol
                    </span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">
                    Request <span className="text-slate-400">Entry</span>
                  </h2>
                </header>

                <div className="space-y-6">
                  {/* Email Field */}
                  <div className="relative group">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block ml-1">
                      Professional Email
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"
                        size={18}
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. name@company.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-5 py-4 text-sm font-semibold focus:outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none"
                      />
                    </div>
                    {error && (
                      <div className="mt-3 flex items-center gap-2 text-red-500 px-1">
                        <div className="w-1 h-1 bg-red-500 rounded-full" />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          {error}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Info Box */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex gap-4 items-start shadow-inner">
                    <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm text-indigo-600">
                      <Info size={16} />
                    </div>
                    <p className="text-[11px] font-bold text-slate-500 leading-relaxed uppercase tracking-wider">
                      Note: Requests are typically authorized within 24 business
                      hours.
                    </p>
                  </div>
                </div>

                <div className="pt-4 space-y-6">
                  <button
                    onClick={handleRequest}
                    disabled={loading || !email}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <>
                        Transmit Request <Send size={16} />
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => navigate("/login")}
                    className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 hover:text-slate-900 transition-all w-full uppercase tracking-[0.15em]"
                  >
                    <ArrowLeft size={14} strokeWidth={3} /> Abort Operation
                  </button>
                </div>
              </div>
            )}
          </div>

          <p className="mt-8 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            © 2026 Internal Admin Infrastructure
          </p>
        </div>
      </div>
    </div>
  );
}
