import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f97316"];

const SegmentationCharts = () => {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* DEVICE */}

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Device Distribution</h2>

        <div className="h-[260px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={[
                  { name: "Desktop", value: 55 },
                  { name: "Mobile", value: 35 },
                  { name: "Tablet", value: 10 },
                ]}
                dataKey="value"
                outerRadius={90}
                label
              >
                <Cell fill={COLORS[0]} />
                <Cell fill={COLORS[1]} />
                <Cell fill={COLORS[2]} />
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* TRAFFIC SOURCE */}

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Traffic Source</h2>

        <div className="h-[260px]">
          <ResponsiveContainer>
            <BarChart
              data={[
                { source: "Google", visits: 400 },
                { source: "Direct", visits: 300 },
                { source: "Social", visits: 200 },
                { source: "Email", visits: 100 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="source" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="visits" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SegmentationCharts;
