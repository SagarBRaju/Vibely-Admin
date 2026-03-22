import { useEffect, useState, useRef, useMemo } from "react";
import {
  Search,
  Shield,
  Trash2,
  UserPlus,
  Pencil,
  X,
  Mail,
  Fingerprint,
  Activity,
  AlertCircle,
  MoreVertical,
  ShieldCheck,
  CheckCircle2,
  Slash,
  Unlock,
  ChevronRight,
  UserX,
} from "lucide-react";

import {
  getAdminsApi,
  updateAdminApi,
  createAdminApi,
  deleteAdminApi,
} from "../../network/AdminManagement";
import UnauthorizedPage from "../generic/UnauthorizedPage";

export default function AdminManagementPage() {
  const [isAuthorized, setIsAuthorized] = useState(null);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [confirmModal, setConfirmModal] = useState(null);
  const [editModal, setEditModal] = useState(null);
  const [createModal, setCreateModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const loadAdmins = async () => {
    setLoading(true);
    try {
      const res = await getAdminsApi();
      if (res.status) {
        setAdmins(res.data || []);
        setIsAuthorized(true);
      }
    } catch (error) {
      console.error("Failed to sync node cluster:", error);
      if (error?.response?.data?.errorCode === "AUTH-403") {
        setIsAuthorized(false);
      } else {
        setIsAuthorized(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const filteredAdmins = useMemo(() => {
    const s = search.toLowerCase();
    return admins.filter(
      (a) =>
        (a.email?.toLowerCase() || "").includes(s) ||
        (a.userId?.toLowerCase() || "").includes(s) ||
        a.roles?.some((role) => role.toLowerCase().includes(s)),
    );
  }, [admins, search]);

  if (isAuthorized === null) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#F8FAFC]">
        <PremiumSpinner size="lg" />
      </div>
    );
  }

  if (isAuthorized === false) {
    return (
      <UnauthorizedPage
        onBack={() => navigate("/dashboard")}
        onRequestAccess={() => navigate("/request-access")}
      />
    );
  }

  return (
    <div className="flex-1 h-screen bg-[#F8FAFC] flex flex-col overflow-hidden font-sans selection:bg-indigo-600 selection:text-white">
      <header className="bg-white/70 backdrop-blur-md border-b border-slate-200/60 px-6 py-4 flex-shrink-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 text-white shadow-lg">
              <ShieldCheck size={22} strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Admin <span className="text-indigo-600">Management</span>
              </h1>
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Manage Admin Users
              </div>
            </div>
          </div>

          <button
            onClick={() => setCreateModal(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-[12px] font-bold transition-all shadow-md active:scale-95"
          >
            <UserPlus size={16} />
            <span>Add Admin</span>
          </button>
        </div>
      </header>

      <div className="flex-shrink-0 px-6 pt-6 pb-2">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600"
            />
            <input
              placeholder="Search email, ID or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 pl-11 pr-4 py-3 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm"
            />
          </div>
          <div className="flex items-center gap-6 bg-slate-900 px-6 py-3 rounded-2xl shadow-sm border border-slate-800">
            <div className="pr-6 border-r border-slate-700">
              <p className="text-[8px] font-bold text-indigo-400 uppercase tracking-tighter">
                Current Users
              </p>
              <p className="text-lg font-bold text-white leading-none">
                {filteredAdmins.length}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Activity size={16} className="text-emerald-400 animate-pulse" />
              <p className="text-[10px] font-bold text-white uppercase tracking-wider">
                Sync Active
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 overflow-hidden px-6 py-4 mb-4">
        <div className="max-w-7xl mx-auto h-full bg-white rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-200/20 overflow-hidden flex flex-col">
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <PremiumSpinner size="lg" />
            </div>
          ) : filteredAdmins.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <UserX size={32} strokeWidth={1.5} />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest">
                No matching identities
              </p>
              <p className="text-[10px] mt-1 italic">Verify query parameters</p>
            </div>
          ) : (
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead className="sticky top-0 bg-white/95 backdrop-blur-sm z-10 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Identity Profile
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Permission Matrix
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Security State
                    </th>
                    <th className="px-6 py-4 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredAdmins.map((admin) => (
                    <AdminRow
                      key={admin.userId}
                      admin={admin}
                      isSuper={admin.roles?.includes("SUPER_ADMIN")}
                      onEdit={() => setEditModal(admin)}
                      onDelete={() =>
                        setConfirmModal({ type: "delete", admin })
                      }
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {createModal && (
        <CreateModal
          close={() => setCreateModal(false)}
          loading={actionLoading}
          onCreate={async (data) => {
            setActionLoading(true);
            try {
              await createAdminApi(data);
              await loadAdmins();
              setCreateModal(false);
            } finally {
              setActionLoading(false);
            }
          }}
        />
      )}

      {editModal && (
        <EditModal
          admin={editModal}
          close={() => setEditModal(null)}
          loading={actionLoading}
          onSave={async (data) => {
            setActionLoading(true);
            try {
              await updateAdminApi(data);
              await loadAdmins();
              setEditModal(null);
            } finally {
              setActionLoading(false);
            }
          }}
        />
      )}

      {confirmModal && (
        <ConfirmModal
          title="Revoke Access"
          message={`Destroy access tokens for ${confirmModal.admin.email}?`}
          loading={actionLoading}
          onConfirm={async () => {
            setActionLoading(true);
            try {
              await deleteAdminApi(confirmModal.admin.userId);
              await loadAdmins();
              setConfirmModal(null);
            } finally {
              setActionLoading(false);
            }
          }}
          close={() => setConfirmModal(null)}
        />
      )}
    </div>
  );
}

function AdminRow({ admin, isSuper, onEdit, onDelete }) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const h = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setShowMenu(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <tr className="group hover:bg-slate-50/50 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div
            className={`h-10 w-10 rounded-xl flex items-center justify-center font-bold text-sm border ${
              isSuper
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-indigo-50 text-indigo-600 border-indigo-100"
            }`}
          >
            {admin.email?.substring(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-sm truncate">
                {admin.email}
              </span>
              {isSuper && (
                <span className="px-1.5 py-0.5 rounded-md bg-indigo-600 text-[8px] font-bold text-white uppercase">
                  Root
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-400 font-medium">
              ID: {admin.userId}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-wrap gap-1.5">
          {admin.roles?.map((role) => (
            <span
              key={role}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-[9px] font-bold uppercase border border-slate-200/50"
            >
              <Shield size={10} /> {role.replace("_", " ")}
            </span>
          ))}
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <StatusBadge
            active={admin.approved}
            label="Apprvd"
            icon={<CheckCircle2 size={10} />}
          />
          <StatusBadge
            active={admin.enabled}
            label="Enabld"
            icon={<Unlock size={10} />}
          />
          <StatusBadge
            active={!admin.blocked}
            label="Blockd"
            icon={<Slash size={10} />}
            isDanger={admin.blocked}
          />
        </div>
      </td>
      <td className="px-6 py-4 text-right relative" ref={menuRef}>
        {!isSuper && (
          <>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className={`p-2 rounded-lg transition-colors ${
                showMenu
                  ? "bg-slate-900 text-white"
                  : "text-slate-400 hover:bg-slate-100"
              }`}
            >
              <MoreVertical size={18} />
            </button>
            {showMenu && (
              <div className="absolute right-6 top-12 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">
                <div className="p-1.5">
                  <button
                    onClick={() => {
                      onEdit();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-[10px] font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all uppercase"
                  >
                    <Pencil size={14} /> Update Access
                  </button>
                  <button
                    onClick={() => {
                      onDelete();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-[10px] font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all uppercase"
                  >
                    <Trash2 size={14} /> Revoke Node
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </td>
    </tr>
  );
}

function Modal({ title, children, close }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-slate-900/40">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-8 pt-8 pb-4 flex justify-between items-center border-b border-slate-50">
          <h3 className="font-bold text-2xl text-slate-900 tracking-tight italic">
            {title}
          </h3>
          <button
            onClick={close}
            className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="px-8 pb-8 pt-4 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

function EditModal({ admin, close, onSave, loading }) {
  const [form, setForm] = useState({ ...admin });
  return (
    <Modal title="Update Admin User Details" close={close}>
      <div className="space-y-6">
        <div className="p-5 bg-slate-900 rounded-2xl text-white shadow-lg overflow-hidden relative group">
          <ShieldCheck
            size={80}
            className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-125 transition-transform"
          />
          <p className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest mb-1">
            Target User
          </p>
          <p className="font-bold text-lg truncate">{form.email}</p>
        </div>
        <div className="space-y-1">
          <PremiumToggle
            label="Approved"
            desc="Whitelist in database"
            value={form.approved}
            onChange={(v) => setForm({ ...form, approved: v })}
          />
          <PremiumToggle
            label="Login Enabled"
            desc="Active session capability"
            value={form.enabled}
            onChange={(v) => setForm({ ...form, enabled: v })}
          />
          <PremiumToggle
            label="Blacklist"
            desc="Immediate lockout"
            danger
            value={form.blocked}
            onChange={(v) => setForm({ ...form, blocked: v })}
          />
        </div>
        <button
          onClick={() => onSave(form)}
          disabled={loading}
          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-indigo-200 flex justify-center"
        >
          {loading ? <PremiumSpinner size="sm" /> : "Deploy Changes"}
        </button>
      </div>
    </Modal>
  );
}

function CreateModal({ close, onCreate, loading }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("ADMIN");
  return (
    <Modal title="Admin User Details" close={close}>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
            Admin User Email
          </label>
          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
            />
            <input
              autoFocus
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-4 text-sm font-bold focus:bg-white outline-none transition-all"
              placeholder="admin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
            Role
          </label>
          <div className="grid grid-cols-2 gap-3">
            {["ADMIN", "SUPER_ADMIN"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`py-4 rounded-xl border-2 text-[10px] font-bold transition-all uppercase ${
                  role === r
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200"
                }`}
              >
                {r.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={() => onCreate({ email, roles: [role] })}
          disabled={!email || loading}
          className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <PremiumSpinner size="sm" />
          ) : (
            <>
              Authorize <ChevronRight size={16} />
            </>
          )}
        </button>
      </div>
    </Modal>
  );
}

function ConfirmModal({ title, message, onConfirm, close, loading }) {
  return (
    <Modal title={title} close={close}>
      <div className="text-center space-y-6">
        <div className="h-20 w-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto animate-pulse">
          <AlertCircle size={40} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900 uppercase text-sm mb-1">
            Destructive Action
          </h4>
          <p className="text-xs text-slate-400 font-medium px-4">{message}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={close}
            disabled={loading}
            className="py-4 text-[10px] font-bold text-slate-400 hover:bg-slate-50 rounded-xl uppercase"
          >
            Abort
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="py-4 text-[10px] font-bold bg-red-600 text-white rounded-xl uppercase shadow-lg shadow-red-100 flex justify-center items-center"
          >
            {loading ? <PremiumSpinner size="sm" /> : "Confirm Revoke"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

function PremiumToggle({ label, desc, value, onChange, danger }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
      <div>
        <p className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-[10px] text-slate-400">{desc}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`h-6 w-11 rounded-full relative transition-all ${
          value ? (danger ? "bg-red-500" : "bg-indigo-600") : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${
            value ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function StatusBadge({ active, label, icon, isDanger }) {
  const colorClass = active
    ? isDanger
      ? "text-red-600 bg-red-50"
      : "text-emerald-600 bg-emerald-50"
    : "text-slate-300 bg-slate-50 grayscale";
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center border border-current/20 ${colorClass}`}
      >
        {icon}
      </div>
      <span className="text-[7px] font-bold uppercase tracking-tighter text-slate-500">
        {label}
      </span>
    </div>
  );
}

function PremiumSpinner({ size = "md" }) {
  const s = size === "lg" ? "h-12 w-12 border-4" : "h-5 w-5 border-2";
  return (
    <div className="relative">
      <div className={`${s} border-slate-100 rounded-full`} />
      <div
        className={`${s} border-indigo-600 border-t-transparent rounded-full animate-spin absolute inset-0`}
      />
    </div>
  );
}
