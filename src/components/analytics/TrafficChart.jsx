import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", visits: 4000, revenue: 2400, sessions: 1800 },
  { month: "Feb", visits: 3200, revenue: 2100, sessions: 1500 },
  { month: "Mar", visits: 5200, revenue: 3800, sessions: 2400 },
  { month: "Apr", visits: 4800, revenue: 4200, sessions: 2200 },
  { month: "May", visits: 6100, revenue: 5200, sessions: 2900 },
  { month: "Jun", visits: 7200, revenue: 6300, sessions: 3400 },
];

const TrafficChart = ({ metric }) => {
  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Traffic Performance</h2>

      <div className="h-[350px]">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey={metric}
              stroke="#6366f1"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrafficChart;
