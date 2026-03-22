import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Bell,
  Shield,
  Command,
  Circle,
  ChevronDown,
} from "lucide-react";

const SidebarItem = ({ icon: Icon, label, children, collapsed }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isChildActive = children?.some(
    (child) => location.pathname === child.to,
  );
  const isActive = isChildActive;

  return (
    <div className="w-full mb-1">
      <button
        onClick={() => !collapsed && setIsOpen(!isOpen)}
        className={`w-full group flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 relative
          ${
            isActive
              ? "bg-slate-900 text-white shadow-lg shadow-slate-200"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
          }
          ${collapsed ? "justify-center px-0" : ""}`}
      >
        <div
          className={`flex items-center gap-3.5 ${collapsed ? "justify-center" : ""}`}
        >
          <Icon
            size={20}
            strokeWidth={isActive ? 2.5 : 1.8}
            className="shrink-0 transition-transform duration-300 group-hover:scale-110"
          />
          {!collapsed && (
            <span className="text-[13px] font-bold tracking-tight whitespace-nowrap">
              {label}
            </span>
          )}
        </div>
        {!collapsed && children && (
          <ChevronDown
            size={14}
            className={`transition-transform duration-500 opacity-50 ${isOpen ? "rotate-180" : ""}`}
          />
        )}
      </button>

      {!collapsed && isOpen && children && (
        <div className="mt-1 ml-4 pl-6 border-l border-slate-100 space-y-1 animate-in fade-in slide-in-from-top-1 duration-400">
          {children.map((child) => (
            <NavLink
              key={child.to}
              to={child.to}
              className={({ isActive }) =>
                `block px-4 py-2 text-[12px] font-semibold rounded-xl transition-all ${isActive ? "text-indigo-600 bg-indigo-50/50" : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"}`
              }
            >
              {child.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const menu = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      children: [{ label: "Overview", to: "/dashboard" }],
    },
    {
      label: "App Management",
      icon: FileText,
      children: [
        { label: "Roles", to: "/app-management/roles" },
        { label: "Subscriptions", to: "/app-management/subscriptions" },
        { label: "Banners", to: "/app-management/banners" },
        { label: "Coupons", to: "/app-management/coupons" },
        { label: "App Logs", to: "/app-management/logs" },
      ],
    },
    {
      label: "App User Management",
      icon: Users,
      children: [
        { label: "Users", to: "/users" },
        { label: "User Activity", to: "/users/activity" },
      ],
    },
    {
      label: "Payments",
      icon: CreditCard,
      children: [
        { label: "Transactions", to: "/payments/transactions" },
        { label: "Refunds", to: "/payments/refunds" },
      ],
    },
    {
      label: "Content Management",
      icon: FileText,
      children: [
        { label: "App Home Page Management", to: "/content/categories" },
      ],
    },
    {
      label: "Notifications",
      icon: Bell,
      children: [
        { label: "Send Notification", to: "/notifications/send" },
        { label: "History", to: "/notifications/history" },
        { lable: "MyNotifications", to: "/my-notifications" },
      ],
    },
    {
      label: "Admin Management",
      icon: Shield,
      children: [
        { label: "Admin Users", to: "/admin-management/admin-users" },
        { label: "Admin Roles", to: "/admin-management/roles" },
      ],
    },
    {
      label: "Settings",
      icon: Settings,
      children: [{ label: "Profile", to: "/settings/profile" }],
    },
  ];

  const logout = () => {
    localStorage.removeItem("admin_token");
    window.location.href = "/login";
  };

  return (
    <div
      className={`h-screen flex flex-col bg-white border-r border-slate-100 transition-all duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] relative shadow-[1px_0_0_0_rgba(0,0,0,0.02)] ${collapsed ? "w-[88px]" : "w-[290px]"}`}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-10 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-400 shadow-md z-[100] transition-all hover:scale-110 group/toggle"
      >
        <div className="transition-transform duration-500 group-hover/toggle:rotate-180">
          {collapsed ? (
            <ChevronRight size={10} strokeWidth={3} />
          ) : (
            <ChevronLeft size={10} strokeWidth={3} />
          )}
        </div>
      </button>

      <div className="flex-1 px-4 py-2 space-y-1 overflow-y-auto no-scrollbar">
        {!collapsed && (
          <div className="px-4 mb-4 mt-2 flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.25em]">
              Directory
            </span>
            <Circle
              size={6}
              className="text-emerald-400 fill-emerald-400 animate-pulse"
            />
          </div>
        )}
        {menu.map((item) => (
          <SidebarItem key={item.label} {...item} collapsed={collapsed} />
        ))}
      </div>
      <div className="p-4 shrink-0 bg-white border-t border-slate-50">
        <button
          onClick={logout}
          className={`flex items-center gap-4 w-full px-4 py-4 rounded-2xl text-slate-400 hover:bg-red-50 hover:text-red-600 transition-all duration-500 group/logout ${collapsed ? "justify-center px-0" : ""}`}
        >
          <LogOut
            size={18}
            strokeWidth={2.5}
            className="shrink-0 transition-transform group-hover/logout:-translate-x-1"
          />
          {!collapsed && (
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap">
              Terminate
            </span>
          )}
        </button>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`,
        }}
      />
    </div>
  );
};

export default Sidebar;
