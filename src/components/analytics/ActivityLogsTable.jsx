import { useState, useMemo } from "react";

const logs = [
  {
    id: 1,
    user: "John Doe",
    action: "Created Report",
    module: "Reports",
    status: "success",
    ip: "192.168.1.21",
    device: "Chrome / Windows",
    time: "2026-03-05 09:12",
  },
  {
    id: 2,
    user: "Sarah Smith",
    action: "Login Attempt",
    module: "Auth",
    status: "failed",
    ip: "192.168.1.50",
    device: "Safari / iPhone",
    time: "2026-03-05 09:25",
  },
];

const statusColors = {
  success: "bg-green-100 text-green-600",
  failed: "bg-red-100 text-red-600",
};

const ActivityLogsTable = () => {
  const [status, setStatus] = useState("all");
  const [module, setModule] = useState("all");

  const filtered = useMemo(() => {
    return logs
      .filter((l) => (status === "all" ? true : l.status === status))
      .filter((l) => (module === "all" ? true : l.module === module));
  }, [status, module]);

  return (
    <div className="bg-white border rounded-xl shadow-sm p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Activity Logs</h2>

        <div className="flex gap-3">
          <select
            value={module}
            onChange={(e) => setModule(e.target.value)}
            className="border px-3 py-2 rounded-lg text-sm"
          >
            <option value="all">All Modules</option>
            <option value="Reports">Reports</option>
            <option value="Auth">Auth</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border px-3 py-2 rounded-lg text-sm"
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-gray-500 text-left">
            <th className="py-3">User</th>
            <th>Action</th>
            <th>Module</th>
            <th>Status</th>
            <th>Device</th>
            <th>IP</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((log) => (
            <tr
              key={log.id}
              className="border-b last:border-none hover:bg-gray-50"
            >
              <td className="py-3 font-medium">{log.user}</td>

              <td>{log.action}</td>

              <td>{log.module}</td>

              <td>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${statusColors[log.status]}`}
                >
                  {log.status}
                </span>
              </td>

              <td>{log.device}</td>

              <td className="font-mono text-xs">{log.ip}</td>

              <td>{log.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ActivityLogsTable;
