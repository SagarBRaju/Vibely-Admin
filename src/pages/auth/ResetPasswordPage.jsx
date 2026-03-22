import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Check,
  RefreshCw,
  Loader2,
  ShieldCheck,
  Mail,
  Lock,
} from "lucide-react";
import { resetPasswordApi } from "../../network/AuthApiService";

export default function ResetPasswordPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState(state?.email || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const rules = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const getStrength = () => {
    const passed = Object.values(rules).filter(Boolean).length;
    if (password.length === 0)
      return { label: "Required", color: "bg-slate-100", width: "0%" };
    if (passed <= 1)
      return { label: "Weak", color: "bg-red-400", width: "25%" };
    if (passed <= 3)
      return { label: "Good", color: "bg-amber-400", width: "60%" };
    return { label: "Strong", color: "bg-emerald-500", width: "100%" };
  };

  const handleSubmit = async () => {
    setError("");
    if (!email) return setError("Email is required");
    if (!password || password !== confirmPassword)
      return setError("Passwords do not match");
    if (Object.values(rules).filter(Boolean).length < 3)
      return setError("Password is too weak");

    setLoading(true);
    try {
      await resetPasswordApi({ email, password, confirmPassword });
      setSuccess(true);
    } catch {
      setError("Failed to update password. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans overflow-hidden">
      <div className="hidden md:flex md:w-[45%] bg-slate-900 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-md">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-8 border border-white/10 shadow-2xl">
            <ShieldCheck className="text-white" size={32} />
          </div>

          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tighter mb-6">
            SECURE YOUR <br />
            <span className="text-indigo-400 italic">CREDENTIALS .</span>
          </h1>

          <p className="text-slate-400 text-lg font-medium leading-relaxed mb-12">
            Our multi-layered encryption ensures your new credentials are saved
            with military-grade security.
          </p>

          <div className="space-y-6">
            {[
              "End-to-end encrypted updates",
              "Automatic session termination",
              "Instant security notifications",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <Check
                    className="text-emerald-400"
                    size={14}
                    strokeWidth={3}
                  />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-[#F8FAFC]">
        <div className="w-full max-w-[460px] animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 md:p-12 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.06)]">
            {success ? (
              <div className="text-center py-6">
                <div className="w-24 h-24 bg-emerald-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-emerald-100">
                  <Check className="text-emerald-500" size={48} />
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">
                  PASSWORD UPDATED
                </h2>
                <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium italic">
                  Your new login password has been updated.
                </p>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full bg-slate-900 hover:bg-black text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-slate-200"
                >
                  Proceed to Login
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                <header>
                  <div className="flex items-center gap-2 text-indigo-600 mb-2">
                    <RefreshCw size={18} className="animate-spin-slow" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                      Security Access
                    </span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">
                    Reset <span className="text-slate-400">Password</span>
                  </h2>
                </header>

                <div className="space-y-5">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 block ml-1">
                      Target Account
                    </label>
                    <div className="relative group">
                      <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"
                        size={18}
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@workspace.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-5 py-4 text-sm font-semibold focus:outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 block ml-1">
                      New Secret Key
                    </label>
                    <div className="relative group">
                      <Lock
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"
                        size={18}
                      />
                      <input
                        type={showPass ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-14 py-4 text-sm font-semibold focus:outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none"
                      />
                      <button
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>

                    <div className="mt-4 bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                          NOTE: {getStrength().label}
                        </span>
                        <span className="text-[9px] font-bold text-slate-400 italic">
                          8+ Chars Recommended
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`${getStrength().color} h-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(0,0,0,0.1)]`}
                          style={{ width: getStrength().width }}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 block ml-1">
                      Verify Secret Key
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-semibold focus:outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl animate-shake">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    <span className="text-red-600 text-[10px] font-black uppercase tracking-widest">
                      {error}
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      " Update"
                    )}
                  </button>

                  <button
                    onClick={() => navigate("/login")}
                    className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 hover:text-slate-900 transition-all w-full uppercase tracking-[0.15em]"
                  >
                    <ArrowLeft size={14} strokeWidth={3} /> Back To Login
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
