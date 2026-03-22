import LoginForm from "./components/LoginForm";
import { Fingerprint, Check } from "lucide-react";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans overflow-hidden">
      <div className="hidden md:flex md:w-[45%] bg-slate-900 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-md">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-10 border border-white/10 shadow-2xl">
            <Fingerprint className="text-white" size={32} />
          </div>

          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tighter mb-6 uppercase italic">
            Vibely <br />
            <span className="text-indigo-400">ADMIN PORTAL.</span>
          </h1>

          <p className="text-slate-400 text-lg font-medium leading-relaxed mb-12">
            Enter your encrypted credentials to access the internal management
            infrastructure.
          </p>

          <div className="space-y-6">
            {[
              "Biometric Sync Enabled",
              "Zero-Trust Architecture",
              "Session Monitoring Active",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                  <Check
                    className="text-indigo-400"
                    size={12}
                    strokeWidth={4}
                  />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.2em]">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-[#F8FAFC]">
        <div className="w-full flex justify-center">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
