import { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import {
  Download,
  RefreshCw,
  X,
  Filter,
  Terminal,
  Search,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  FileText,
  FileSpreadsheet,
  Archive,
} from "lucide-react";
import { fetchApiEventLogs } from "../../network/apiEventLogService";

const PAGE_SIZE = 10;

const timeOptions = [
  { label: "01 Minute", value: 1 },
  { label: "15 Minutes", value: 15 },
  { label: "01 Hour", value: 60 },
  { label: "24 Hours", value: 1440 },
];

const defaultFilters = {
  traceId: "",
  result: "",
  userIdentifier: "",
  timeRange: "",
  startDate: "",
  endDate: "",
};

export default function UserActivityPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const loadLogs = async (
    customFilters = appliedFilters,
    currentPage = page,
  ) => {
    setLoading(true);
    try {
      const body = {
        size: PAGE_SIZE,
        page: currentPage,
        createdAt: "ASC",
        traceId: customFilters.traceId || null,
        result: customFilters.result || null,
        userIdentifier: customFilters.userIdentifier || null,
        timeRange: customFilters.timeRange || null,
        startDate: customFilters.startDate || null,
        endDate: customFilters.endDate || null,
      };
      const data = await fetchApiEventLogs(body);
      setLogs(data.data || []);
      setTotalPages(data.totalPages || 0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs(appliedFilters, page);
  }, [page]);

  const applyFilters = () => {
    setAppliedFilters(filters);
    setPage(0);
    setFilterOpen(false);
    loadLogs(filters, 0);
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setPage(0);
    loadLogs(defaultFilters, 0);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFE] p-8 lg:p-14 antialiased selection:bg-indigo-100">
      <div className="max-w-screen-2xl mx-auto space-y-12">
        <Header
          openFilters={() => setFilterOpen(true)}
          openExport={() => setExportOpen(true)}
          refresh={() => loadLogs(appliedFilters, page)}
        />

        <div className="flex flex-col gap-6">
          <FilterChips
            filters={appliedFilters}
            removeFilter={(key) => {
              const updated = { ...appliedFilters, [key]: "" };
              setAppliedFilters(updated);
              loadLogs(updated, 0);
            }}
          />

          <LogsTable logs={logs} loading={loading} />

          <div className="flex justify-between items-center bg-white border border-slate-100 p-4 rounded-[2rem] shadow-sm px-8">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Page {page + 1} <span className="mx-2 opacity-30">/</span> Total{" "}
              {totalPages} Instances
            </p>
            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
          </div>
        </div>
      </div>

      {filterOpen && (
        <FilterModal
          filters={filters}
          setFilters={setFilters}
          applyFilters={applyFilters}
          clearFilters={clearFilters}
          close={() => setFilterOpen(false)}
        />
      )}

      {exportOpen && <ExportModal close={() => setExportOpen(false)} />}
    </div>
  );
}

function Header({ openFilters, openExport, refresh }) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-900 rounded-2xl text-white shadow-xl">
            <Terminal size={20} strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl font-black tracking-tightest text-slate-900">
            App User <span className="text-indigo-600">Activity</span>
          </h1>
        </div>
        <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] ml-1">
          Real-time API Event Monitoring & Audit
        </p>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        <button
          onClick={openFilters}
          className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-indigo-500 transition-all shadow-sm active:scale-95"
        >
          <Filter size={16} /> Filters
        </button>
        <button
          onClick={refresh}
          className="p-4 bg-white border border-slate-200 rounded-2xl hover:text-indigo-600 transition-all active:rotate-180 duration-500"
        >
          <RefreshCw size={18} />
        </button>
        <button
          onClick={openExport}
          className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200"
        >
          <Download size={16} /> Export Data
        </button>
      </div>
    </div>
  );
}

function LogsTable({ logs, loading }) {
  if (loading)
    return (
      <div className="space-y-4">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-20 bg-white border border-slate-50 rounded-3xl animate-pulse"
          />
        ))}
      </div>
    );

  return (
    <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.02)] overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-50/50 border-b border-slate-100">
          <tr>
            {[
              "Identity",
              "Endpoint",
              "Event Track ID",
              "Trace ID",
              "Result",
              "Time",
            ].map((h) => (
              <th
                key={h}
                className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-slate-400"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {logs.map((log, i) => (
            <tr
              key={i}
              className="group hover:bg-slate-50/50 transition-colors"
            >
              <td className="px-8 py-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-[10px] font-black text-indigo-600 uppercase">
                    {log.userIdentifier?.charAt(0) || "U"}
                  </div>
                  <span className="text-sm font-black text-slate-700">
                    {log.userIdentifier}
                  </span>
                </div>
              </td>
              <td className="px-8 py-6">
                <code className="text-[11px] font-bold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  {log.endpoint}
                </code>
              </td>
              <td className="px-8 py-6">
                <span className="text-[10px] font-mono font-bold text-slate-400 tracking-tighter uppercase">
                  {log.eventTrackId}
                </span>
              </td>
              <td className="px-8 py-6">
                <span className="text-[10px] font-mono font-bold text-slate-400 tracking-tighter uppercase">
                  {log.traceId}
                </span>
              </td>
              <td className="px-8 py-6">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    log.result === "SUCCESS"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-rose-50 text-rose-600"
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${log.result === "SUCCESS" ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-rose-500 shadow-[0_0_8px_#f43f5e]"}`}
                  />
                  {log.result}
                </div>
              </td>
              <td className="px-8 py-6">
                <div className="space-y-0.5">
                  <p className="text-xs font-black text-slate-700">
                    {new Date(log.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    {new Date(log.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FilterModal({
  filters,
  setFilters,
  applyFilters,
  clearFilters,
  close,
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        onClick={close}
      />
      <div className="relative bg-white w-full max-w-lg rounded-[3rem] shadow-2xl p-10 border border-white">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-black tracking-tight text-slate-900">
            Query Protocol
          </h3>
          <button
            onClick={close}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
              Identity Filter
            </label>
            <div className="relative">
              <Search
                size={14}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
              />
              <input
                placeholder="Search user identifiers..."
                value={filters.userIdentifier}
                onChange={(e) =>
                  setFilters({ ...filters, userIdentifier: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-11 pr-4 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <select
              value={filters.result}
              onChange={(e) =>
                setFilters({ ...filters, result: e.target.value })
              }
              className="bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 text-sm font-bold outline-none"
            >
              <option value="">All Results</option>
              <option value="SUCCESS">SUCCESS</option>
              <option value="FAILED">FAILED</option>
            </select>
            <select
              value={filters.timeRange}
              onChange={(e) =>
                setFilters({ ...filters, timeRange: e.target.value })
              }
              className="bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 text-sm font-bold outline-none"
            >
              <option value="">Temporal Range</option>
              {timeOptions.map((t) => (
                <option key={t.value} value={t.value}>
                  Last {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-4 mt-12">
          <button
            onClick={clearFilters}
            className="flex-1 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
          >
            Reset Query
          </button>
          <button
            onClick={applyFilters}
            className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-slate-200 active:scale-95 transition-all"
          >
            Execute Search
          </button>
        </div>
      </div>
    </div>
  );
}

function Pagination({ page, totalPages, setPage }) {
  return (
    <div className="flex gap-2">
      <button
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
        className="p-2 border rounded-xl hover:bg-slate-50 disabled:opacity-20 transition-all"
      >
        <ChevronLeft size={18} />
      </button>
      {[...Array(Math.min(3, totalPages))].map((_, i) => (
        <button
          key={i}
          onClick={() => setPage(i)}
          className={`w-10 h-10 rounded-xl text-[11px] font-black transition-all ${page === i ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "hover:bg-slate-50 text-slate-400"}`}
        >
          {i + 1}
        </button>
      ))}
      <button
        disabled={page >= totalPages - 1}
        onClick={() => setPage(page + 1)}
        className="p-2 border rounded-xl hover:bg-slate-50 disabled:opacity-20 transition-all"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

function ExportModal({ close }) {
  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        onClick={close}
      />
      <div className="relative bg-white w-full max-w-sm rounded-[3rem] shadow-2xl p-10 text-center">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6">
          <Archive size={28} />
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-2">
          Initialize Export
        </h3>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-10">
          Select Output Standard
        </p>

        <div className="space-y-3">
          {[
            { label: "Portable Document (PDF)", icon: FileText },
            { label: "Financial Spreadsheet (XLS)", icon: FileSpreadsheet },
            { label: "Raw Data Archive (CSV)", icon: Archive },
          ].map((type) => (
            <button
              key={type.label}
              className="w-full flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-indigo-500 hover:bg-white transition-all group"
            >
              <div className="flex items-center gap-3">
                <type.icon
                  size={18}
                  className="text-slate-300 group-hover:text-indigo-600"
                />
                <span className="text-[11px] font-black uppercase text-slate-600">
                  {type.label}
                </span>
              </div>
              <ChevronRight size={14} className="text-slate-200" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}

function FilterChips({ filters, removeFilter }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(filters).map(([key, value]) => {
        if (!value) return null;
        return (
          <button
            key={key}
            onClick={() => removeFilter(key)}
            className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-indigo-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all shadow-sm"
          >
            <span>
              {key}: {value}
            </span>
            <X size={12} />
          </button>
        );
      })}
    </div>
  );
}
