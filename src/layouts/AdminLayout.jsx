import Sidebar from "./layout/Sidebar";
import Topbar from "./layout/Topbar";
import { Outlet } from "react-router-dom";

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col overflow-hidden">
      {/* 1. Topbar */}
      <Topbar />

      <div className="flex flex-1 pt-20 h-screen overflow-hidden">
        {/* 2. Sidebar Container - REMOVED overflow and fixed width */}
        <aside className="fixed left-0 top-20 bottom-0 z-50 bg-white">
          <Sidebar />
        </aside>

        {/* 3. Main Content - Adjusted for dynamic sidebar width */}
        <main className="flex-1 ml-[80px] md:ml-[280px] h-[calc(100vh-80px)] overflow-y-auto p-6 md:p-10 transition-[margin] duration-700 ease-[cubic-bezier(0.2,1,0.2,1)]">
          <div className="max-w-7xl mx-auto">
            <Outlet />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
export default AdminLayout;
