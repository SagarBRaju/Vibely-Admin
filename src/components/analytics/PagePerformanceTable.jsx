import { useState, useMemo } from "react";

const data = [
  { page: "login", visits: 4200, conversion: "4.2%" },
  { page: "profile", visits: 3100, conversion: "3.8%" },
  { page: "home", visits: 2800, conversion: "3.4%" },
  { page: "chat", visits: 1500, conversion: "2.9%" },
];

const PagePerformanceTable = () => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return data.filter((row) =>
      row.page.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Screen Performance</h2>

        <input
          placeholder="Search page..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-lg text-sm"
        />
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-gray-500 text-left">
            <th className="py-3">Page</th>
            <th>Visits</th>
            <th>Conversion</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((row, i) => (
            <tr key={i} className="border-b last:border-none hover:bg-gray-50">
              <td className="py-3 font-medium">{row.page}</td>
              <td>{row.visits}</td>
              <td>{row.conversion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PagePerformanceTable;
