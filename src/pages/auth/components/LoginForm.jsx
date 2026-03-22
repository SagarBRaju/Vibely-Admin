import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  Globe,
} from "lucide-react";
import { loginApi } from "../../../network/AuthApiService";

export default function LoginForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = "Identity required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid identity format";
    }

    if (!formData.password) {
      newErrors.password = "Security key required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setApiError("");
    setErrors({});
    if (!validate()) return;
    setLoading(true);

    try {
      const response = await loginApi(formData);
      const data = response.data;

      if (data.accessToken) {
        localStorage.setItem("admin_token", data.accessToken);
        localStorage.setItem("admin_user", JSON.stringify(data));
        navigate("/dashboard");
      } else if (data.status === "RESET_REQUIRED") {
        navigate("/reset-password", { state: { email: formData.email } });
      } else if (data.status === "NOT_APPROVED") {
        navigate("/request-access", { state: { email: formData.email } });
      }
    } catch (err) {
      const errorCode = err?.response?.data?.errorCode;
      const errorDesc = err?.response?.data?.errorDescription;

      if (errorCode === "FIRST_TIME_USER") {
        navigate("/reset-password", { state: { email: formData.email } });
      } else if (errorCode === "ADMIN_NOT_APPROVED") {
        navigate("/request-access", { state: { email: formData.email } });
      } else {
        setApiError(errorDesc || "Authentication failed. Unauthorized access.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[480px] animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="bg-white border border-slate-200/60 rounded-[3rem] p-10 md:p-14 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.08)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50/50 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="mb-12">
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">
            Vibely ADMIN{" "}
            <span className="text-slate-400 font-normal">Login</span>
          </h2>
          <p className="text-slate-500 text-sm mt-3 font-medium leading-relaxed">
            Enter your encrypted credentials to access the central
            infrastructure.
          </p>
        </div>

        {apiError && (
          <div className="mb-8 flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 animate-in shake duration-500">
            <AlertCircle size={18} className="shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-widest leading-tight">
              {apiError}
            </span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="group relative space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 block">
              UserId Or Email
            </label>
            <div className="relative transition-all duration-300">
              <Mail
                size={18}
                className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors duration-300 ${
                  errors.email
                    ? "text-red-400"
                    : "text-slate-300 group-focus-within:text-indigo-500"
                }`}
              />
              <input
                type="email"
                placeholder="id@system.com"
                className={`w-full bg-slate-50/50 border rounded-2xl pl-14 pr-6 py-5 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-8 focus:ring-indigo-500/5 ${
                  errors.email
                    ? "border-red-200 bg-red-50/30 text-red-900"
                    : "border-slate-100 text-slate-900 focus:border-indigo-400 focus:bg-white focus:shadow-sm"
                }`}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
            {errors.email && (
              <p className="text-[9px] text-red-500 font-black uppercase tracking-tighter ml-1">
                {errors.email}
              </p>
            )}
          </div>

          <div className="group relative space-y-3">
            <div className="flex justify-between items-center px-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">
                Password
              </label>
              <button
                type="button"
                onClick={() =>
                  navigate("/reset-password", {
                    state: { email: formData.email },
                  })
                }
                className="text-[9px] font-black text-indigo-500 uppercase tracking-widest hover:text-indigo-800 transition-colors"
              >
                Reset Password
              </button>
            </div>
            <div className="relative">
              <Lock
                size={18}
                className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors duration-300 ${
                  errors.password
                    ? "text-red-400"
                    : "text-slate-300 group-focus-within:text-indigo-500"
                }`}
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••••••"
                className={`w-full bg-slate-50/50 border rounded-2xl pl-14 pr-14 py-5 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-8 focus:ring-indigo-500/5 ${
                  errors.password
                    ? "border-red-200 bg-red-50/30 text-red-900"
                    : "border-slate-100 text-slate-900 focus:border-indigo-400 focus:bg-white focus:shadow-sm"
                }`}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[9px] text-red-500 font-black uppercase tracking-tighter ml-1">
                {errors.password}
              </p>
            )}
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-black text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-[0.98] group disabled:bg-slate-300"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  Login
                  <ChevronRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-12 text-center border-t border-slate-50 pt-10">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Identity missing?{" "}
            <button
              type="button"
              onClick={() => navigate("/request-access")}
              className="text-indigo-600 font-black hover:text-indigo-800 transition-colors ml-1"
            >
              Request Access
            </button>
          </p>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-6 opacity-30 grayscale transition-all hover:grayscale-0 hover:opacity-100">
        <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-slate-600">
          <Globe size={12} /> Vibely Admin
        </div>
        <div className="w-1 h-1 bg-slate-300 rounded-full" />
        <div className="text-[9px] font-bold uppercase tracking-widest text-slate-600">
          v4.0.2 Stable
        </div>
      </div>
    </div>
  );
}
