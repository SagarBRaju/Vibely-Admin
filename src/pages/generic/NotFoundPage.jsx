import { Search, ArrowLeft, Home, Ghost, Compass } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#FDFDFE] overflow-hidden selection:bg-indigo-500 selection:text-white">
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-50/50 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50/30 rounded-full blur-[100px]" />

      <div className="absolute top-1/4 right-20 text-slate-100 rotate-45 animate-bounce transition-all duration-1000">
        <Ghost size={80} strokeWidth={1} />
      </div>
      <div className="absolute bottom-1/4 left-20 text-slate-100 -rotate-12 animate-pulse">
        <Compass size={120} strokeWidth={0.5} />
      </div>

      <div className="relative z-10 w-full max-w-2xl px-6 text-center">
        <div className="mb-8 relative inline-block">
          <h1 className="text-[12rem] font-black text-slate-900 leading-none tracking-tighter opacity-5 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-white rounded-[2rem] shadow-2xl flex items-center justify-center border border-slate-50 group hover:scale-110 transition-transform duration-500">
              <Search size={40} className="text-indigo-600 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="space-y-6 mb-12">
          <h2 className="text-5xl font-black tracking-tighter text-slate-900">
            Lost in <span className="text-indigo-600 italic">Space.</span>
          </h2>
          <p className="text-slate-400 text-lg font-medium max-w-md mx-auto leading-relaxed">
            The page you are looking for has been moved, deleted, or perhaps it
            never existed in this dimension.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center justify-center gap-3 bg-white border border-slate-100 text-slate-900 px-10 py-5 rounded-2xl text-sm font-bold tracking-widest uppercase transition-all shadow-sm hover:bg-slate-50 active:scale-95 w-full sm:w-auto"
          >
            <ArrowLeft
              size={18}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Go Back
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="group flex items-center justify-center gap-3 bg-slate-900 hover:bg-indigo-600 text-white px-10 py-5 rounded-2xl text-sm font-bold tracking-widest uppercase transition-all shadow-2xl shadow-slate-200 active:scale-95 w-full sm:w-auto"
          >
            <Home
              size={18}
              className="group-hover:scale-110 transition-transform"
            />
            Dashboard
          </button>
        </div>

        <div className="mt-20 flex flex-col items-center gap-4">
          <div className="h-px w-12 bg-slate-200" />
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em]">
            Error Code: 0x404 • Resource Missing
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
