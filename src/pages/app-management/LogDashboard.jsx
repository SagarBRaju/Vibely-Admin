import { useEffect, useRef, useState } from "react";
import {
  FiRefreshCw,
  FiFilter,
  FiX,
  FiTerminal,
  FiActivity,
  FiClock,
  FiChevronDown,
  FiLayers,
  FiAlertCircle,
  FiDatabase,
  FiSearch,
} from "react-icons/fi";

export default function LogDashboard() {
  const DEFAULT_SIZE = 15;
  const [logs, setLogs] = useState([]);
  const [liveLogs, setLiveLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_SIZE);
  const [minutes, setMinutes] = useState("");
  const [live, setLive] = useState(true);
  const [showFilter, setShowFilter] = useState(false);
  const [levelFilters, setLevelFilters] = useState([]);
  const [showLiveConfirm, setShowLiveConfirm] = useState(false);

  const wsRef = useRef(null);

  // --- Logic Helpers ---
  function parseLog(line) {
    try {
      const index = line.indexOf("{");
      if (index === -1)
        return {
          message: line,
          timestamp: new Date().toISOString(),
          level: "INFO",
        };
      return JSON.parse(line.substring(index));
    } catch {
      return {
        message: line,
        timestamp: new Date().toISOString(),
        level: "INFO",
      };
    }
  }

  const loadLogs = async (p = 0, m = minutes) => {
    setLoading(true);
    let url = `http://localhost:8080/logs/range?page=${p}&size=${pageSize}`;
    if (m) url += `&minutes=${m}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      setLogs(data.logs.map(parseLog));
      setPage(data.page);
      setTotal(data.total);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const startLiveStream = () => {
    if (wsRef.current) return;
    const ws = new WebSocket("ws://localhost:8080/log-stream");
    wsRef.current = ws;
    ws.onmessage = (event) => {
      const parsed = parseLog(event.data);
      setLiveLogs((prev) => [parsed, ...prev].slice(0, 500));
    };
  };

  const stopLiveStream = () => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
  };

  const goLive = async () => {
    stopLiveStream();
    setLive(true);
    setLogs([]);
    setLiveLogs([]);
    setMinutes("");
    setLevelFilters([]);
    await loadLogs(0, "1");
    startLiveStream();
  };

  const toggleLevel = (lvl) => {
    setLevelFilters((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl],
    );
  };

  const combinedLogs = live ? [...liveLogs, ...logs] : logs;
  const filteredLogs = combinedLogs.filter(
    (log) => levelFilters.length === 0 || levelFilters.includes(log.level),
  );
  const totalPages = Math.ceil(total / pageSize);

  useEffect(() => {
    goLive();
    return () => stopLiveStream();
  }, []);

  // --- Sub-Components ---
  function LogRow({ log }) {
    const [open, setOpen] = useState(false);

    const levelStyles = {
      ERROR: "text-red-600 bg-red-50 border-red-100",
      WARN: "text-amber-700 bg-amber-50 border-amber-100",
      INFO: "text-indigo-600 bg-indigo-50 border-indigo-100",
    };

    return (
      <div
        className={`group border-b border-slate-100 transition-all ${open ? "bg-slate-50/80 shadow-inner" : "hover:bg-slate-50/40"}`}
      >
        <div
          onClick={() => setOpen(!open)}
          className="grid grid-cols-[160px,80px,1fr,180px] px-8 py-3.5 items-center cursor-pointer font-mono text-[11px]"
        >
          <div className="text-slate-400 flex items-center gap-3">
            <span
              className={`w-1.5 h-1.5 rounded-full ${live ? "bg-emerald-500 animate-pulse" : "bg-slate-300"}`}
            />
            {new Date(log.timestamp).toLocaleTimeString([], {
              hour12: false,
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </div>

          <div>
            <span
              className={`px-2 py-0.5 border rounded text-[9px] font-black tracking-tighter ${levelStyles[log.level] || levelStyles.INFO}`}
            >
              {log.level}
            </span>
          </div>

          <div
            className={`truncate pr-8 font-medium ${log.level === "ERROR" ? "text-red-700" : "text-slate-700"}`}
          >
            {log.message}
          </div>

          <div className="text-slate-400 text-right text-[10px] italic opacity-0 group-hover:opacity-100 transition-opacity">
            {log.method ? log.className?.split(".").pop() : "system"}
          </div>
        </div>

        {open && (
          <div className="px-12 py-8 bg-white border-y border-slate-100 animate-in slide-in-from-top-1">
            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-slate-50">
              <FiActivity className="text-indigo-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                Contextual Meta-Data
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {Object.entries(log)
                .filter(
                  ([k]) =>
                    ![
                      "stackTrace",
                      "exception",
                      "message",
                      "timestamp",
                    ].includes(k),
                )
                .map(([k, v]) => (
                  <div
                    key={k}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100"
                  >
                    <p className="text-[9px] uppercase font-black text-slate-400 mb-1 tracking-widest">
                      {k}
                    </p>
                    <p className="text-xs font-mono text-slate-800 break-all">
                      {String(v)}
                    </p>
                  </div>
                ))}
            </div>

            {(log.exception || log.stackTrace) && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-red-600 font-black text-[10px] uppercase tracking-widest">
                  <FiAlertCircle /> Runtime Stack
                </div>
                <div className="bg-slate-900 rounded-2xl p-6 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto shadow-xl">
                  {log.exception && (
                    <p className="text-red-400 mb-4 font-bold border-b border-slate-800 pb-2">
                      {log.exception}
                    </p>
                  )}
                  {log.stackTrace && (
                    <pre className="whitespace-pre opacity-80">
                      {log.stackTrace}
                    </pre>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 p-6 lg:p-12 font-sans antialiased">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* NAV HUD */}
        <header className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 bg-white shadow-sm border border-slate-200 rounded-2xl flex items-center justify-center text-indigo-600">
              <FiTerminal size={22} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-slate-900 italic">
                LOG<span className="text-indigo-600">STREAM</span>
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span
                  className={`w-2 h-2 rounded-full ${live ? "bg-emerald-500 animate-pulse" : "bg-slate-300"}`}
                />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Environment: production-main
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setShowFilter(true)}
              className="px-5 py-2.5 hover:bg-slate-50 text-slate-600 rounded-xl transition-all text-[11px] font-black uppercase tracking-widest flex items-center gap-2"
            >
              <FiClock /> Range
            </button>
            <button
              onClick={goLive}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 transition-all text-[11px] font-black uppercase tracking-widest flex items-center gap-2"
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} />{" "}
              {live ? "Refresh" : "Go Live"}
            </button>
          </div>
        </header>

        {/* CONTROLS */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-200 pb-6">
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
            {["INFO", "WARN", "ERROR"].map((lvl) => (
              <button
                key={lvl}
                onClick={() => toggleLevel(lvl)}
                className={`px-5 py-2 text-[10px] font-black rounded-xl border transition-all uppercase tracking-widest ${
                  levelFilters.includes(lvl)
                    ? "bg-slate-900 border-slate-900 text-white shadow-md"
                    : "bg-white border-slate-200 text-slate-400 hover:border-slate-400"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
            <input
              placeholder="SEARCH PAYLOAD..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all placeholder:text-slate-300"
            />
          </div>
        </div>

        {/* LOG CONSOLE */}
        <div className="bg-white border border-slate-200 rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="grid grid-cols-[160px,80px,1fr,180px] bg-slate-50/50 px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
            <div>Timestamp</div>
            <div>Severity</div>
            <div>Event Payload</div>
            <div className="text-right">Origin</div>
          </div>

          <div className="max-h-[65vh] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
            {loading ? (
              <div className="py-32 flex flex-col items-center justify-center gap-4">
                <div className="w-8 h-8 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">
                  Syncing Stream
                </p>
              </div>
            ) : (
              filteredLogs.map((log, i) => <LogRow key={i} log={log} />)
            )}
          </div>
        </div>

        {/* FOOTER PAGINATION */}
        {!live && (
          <footer className="flex justify-between items-center bg-white border border-slate-200 p-5 rounded-[1.5rem] shadow-sm">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Viewport Size
              </span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(0);
                  loadLogs(0, minutes);
                }}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-600 outline-none hover:border-indigo-300 transition-colors"
              >
                {[15, 50, 100].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-8">
              <button
                disabled={page === 0}
                onClick={() => loadLogs(page - 1)}
                className="text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 disabled:opacity-20 transition-all"
              >
                Prev_Sector
              </button>
              <div className="h-4 w-px bg-slate-100" />
              <span className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                {page + 1} <span className="text-slate-300 mx-1">/</span>{" "}
                {totalPages}
              </span>
              <div className="h-4 w-px bg-slate-100" />
              <button
                disabled={page >= totalPages - 1}
                onClick={() => loadLogs(page + 1)}
                className="text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 disabled:opacity-20 transition-all"
              >
                Next_Sector
              </button>
            </div>
          </footer>
        )}
      </div>

      {/* MODALS */}
      {showFilter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/10 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 w-full max-w-sm shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <FiClock className="text-indigo-600" size={24} />
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">
                Time History
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {[1, 15, 60, 1440].map((m) => (
                <button
                  key={m}
                  onClick={async () => {
                    if (live) {
                      setMinutes(m);
                      setShowLiveConfirm(true);
                      setShowFilter(false);
                    } else {
                      setMinutes(m);
                      await loadLogs(0, m);
                      setShowFilter(false);
                    }
                  }}
                  className="w-full text-left px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-600 hover:bg-indigo-50 transition-all text-xs font-bold text-slate-600"
                >
                  Last {m < 60 ? `${m} Minutes` : `${m / 60} Hour(s)`}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowFilter(false)}
              className="mt-8 w-full text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 hover:text-slate-900 transition-colors"
            >
              Close Window
            </button>
          </div>
        </div>
      )}

      {showLiveConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/20 backdrop-blur-xl">
          <div className="bg-white border border-slate-200 rounded-[3rem] p-12 max-w-md w-full text-center space-y-8 shadow-2xl">
            <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto border border-amber-100">
              <FiClock size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                Detach Stream?
              </h3>
              <p className="text-sm text-slate-500 mt-3 font-medium px-4">
                Loading historical data requires pausing the live websocket. You
                can re-sync at any time.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={confirmHistory}
                className="w-full py-5 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-slate-200"
              >
                Confirm Detachment
              </button>
              <button
                onClick={() => setShowLiveConfirm(false)}
                className="w-full py-5 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-900 transition-colors"
              >
                Maintain Live
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
