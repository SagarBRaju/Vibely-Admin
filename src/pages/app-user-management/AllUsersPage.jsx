import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  MoreHorizontal,
  MapPin,
  Clock,
  Shield,
  UserCheck,
  Users,
  UserPlus,
  Globe,
  Mail,
  ChevronRight,
} from "lucide-react";

const usersData = [
  {
    id: 1,
    name: "John Doe",
    email: "john@email.com",
    role: "Admin",
    status: "active",
    location: "India",
    lastLogin: "2026-03-04 10:12",
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah@email.com",
    role: "User",
    status: "inactive",
    location: "USA",
    lastLogin: "2026-03-03 14:20",
  },
  {
    id: 3,
    name: "Michael Lee",
    email: "michael@email.com",
    role: "Manager",
    status: "active",
    location: "UK",
    lastLogin: "2026-03-04 09:15",
  },
  {
    id: 4,
    name: "Emma Watson",
    email: "emma@email.com",
    role: "User",
    status: "active",
    location: "Canada",
    lastLogin: "2026-03-02 18:10",
  },
];

const AllUsersPage = () => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredUsers = useMemo(() => {
    return usersData
      .filter((u) => (roleFilter === "all" ? true : u.role === roleFilter))
      .filter((u) =>
        statusFilter === "all" ? true : u.status === statusFilter,
      )
      .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));
  }, [search, roleFilter, statusFilter]);

  return (
    <div className="min-h-screen bg-[#FDFDFE] p-8 lg:p-12 antialiased selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* EXECUTIVE HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              User Directory
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500/80 ml-0.5">
              Global Access Management
            </p>
          </div>
          <button className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200 group">
            <UserPlus
              size={16}
              className="group-hover:rotate-12 transition-transform"
            />
            Onboard Member
          </button>
        </header>

        {/* QUICK TELEMETRY STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              label: "Total Accounts",
              val: usersData.length,
              icon: Users,
              color: "text-blue-600",
            },
            {
              label: "Verified Active",
              val: "75%",
              icon: UserCheck,
              color: "text-emerald-600",
            },
            {
              label: "Regional Nodes",
              val: "12",
              icon: Globe,
              color: "text-indigo-600",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white border border-slate-100 p-6 rounded-[2rem] shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                  {stat.label}
                </p>
                <p className="text-2xl font-black text-slate-900">{stat.val}</p>
              </div>
              <div className={`p-4 bg-slate-50 rounded-2xl ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
          ))}
        </div>

        {/* FILTER PROTOCOL */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 bg-white/50 backdrop-blur-md p-4 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="relative w-full lg:w-[400px] group">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"
              size={18}
            />
            <input
              placeholder="Query Identity Name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-50 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/20 transition-all"
            />
          </div>

          <div className="flex gap-3 w-full lg:w-auto">
            <div className="flex-1 lg:flex-none relative">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full appearance-none bg-white border border-slate-100 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-600 outline-none focus:border-indigo-500 transition-all cursor-pointer pr-12"
              >
                <option value="all">All Roles</option>
                <option value="Admin">Privileged Admin</option>
                <option value="Manager">Regional Manager</option>
                <option value="User">Standard User</option>
              </select>
            </div>
            <div className="flex-1 lg:flex-none">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none bg-white border border-slate-100 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-600 outline-none focus:border-indigo-500 transition-all cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="active">Active Signal</option>
                <option value="inactive">Dormant</option>
              </select>
            </div>
          </div>
        </div>

        {/* IDENTITY REPOSITORY TABLE */}
        <div className="bg-white border border-slate-100 rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.02)] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="py-6 px-10 text-left">Principal Identity</th>
                <th className="text-left">Permissions</th>
                <th className="text-left">Status</th>
                <th className="text-left">Location</th>
                <th className="text-left">Temporal Data</th>
                <th className="py-6 px-10 text-right">Protocol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="group hover:bg-slate-50/50 transition-all"
                >
                  <td className="py-6 px-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-sm font-black text-indigo-600 shadow-sm border border-indigo-100 group-hover:scale-110 transition-transform">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900">
                          {user.name}
                        </p>
                        <p className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                          <Mail size={12} /> {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600">
                      <Shield size={12} className="text-indigo-500" />{" "}
                      {user.role}
                    </div>
                  </td>

                  <td>
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        user.status === "active"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${user.status === "active" ? "bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" : "bg-slate-300"}`}
                      />
                      {user.status}
                    </div>
                  </td>

                  <td>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                      <MapPin size={14} className="text-rose-500/60" />{" "}
                      {user.location}
                    </div>
                  </td>

                  <td>
                    <div className="space-y-0.5">
                      <p className="text-xs font-black text-slate-700">
                        {user.lastLogin.split(" ")[0]}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-tighter">
                        <Clock size={10} /> {user.lastLogin.split(" ")[1]}
                      </p>
                    </div>
                  </td>

                  <td className="py-6 px-10 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0">
                      <button className="p-2.5 hover:bg-white hover:text-indigo-600 rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                        <MoreHorizontal size={18} />
                      </button>
                      <button className="bg-slate-900 text-white p-2.5 rounded-xl hover:bg-indigo-600 transition-colors shadow-xl">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="p-20 text-center">
              <p className="text-sm font-black text-slate-300 uppercase tracking-[0.2em]">
                No Identity Matches Found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllUsersPage;
