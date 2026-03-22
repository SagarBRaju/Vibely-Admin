import { Construction, ArrowLeft, Wrench, HardHat, Hammer } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UnderConstructionPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#FDFDFE] overflow-hidden selection:bg-indigo-500 selection:text-white">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-50/50 rounded-full blur-[100px]" />

      <div className="absolute top-20 left-20 text-slate-100 rotate-12 animate-bounce transition-all duration-1000">
        <Wrench size={48} />
      </div>
      <div className="absolute bottom-40 right-20 text-slate-100 -rotate-12 animate-pulse">
        <HardHat size={64} />
      </div>
      <div className="absolute top-1/2 left-10 text-slate-50 opacity-50">
        <Hammer size={32} />
      </div>

      <div className="relative z-10 w-full max-w-xl px-6 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2.5rem] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-50 mb-10 group hover:rotate-6 transition-transform duration-500">
          <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-slate-200">
            <Construction
              size={32}
              strokeWidth={1.5}
              className="group-hover:scale-110 transition-transform"
            />
          </div>
        </div>

        <div className="space-y-4 mb-12">
          <h1 className="text-5xl font-black tracking-tighter text-slate-900 leading-tight">
            Work in <br />
            <span className="text-indigo-600 italic">Progress.</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium max-w-md mx-auto leading-relaxed">
            We are currently refining this area to provide a better experience.
            Please check back soon for updates.
          </p>
        </div>

        <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.03)] inline-block w-full max-w-sm">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="group flex items-center justify-center gap-3 bg-slate-900 hover:bg-indigo-600 text-white px-8 py-5 rounded-2xl text-sm font-bold tracking-widest uppercase transition-all shadow-xl shadow-slate-200 active:scale-95"
            >
              <ArrowLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnderConstructionPage;
