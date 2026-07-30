import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Completed", value: 58 },
  { name: "Scheduled", value: 27 },
  { name: "Cancelled", value: 15 },
];

const COLORS = [
  "#10b981",
  "#3b82f6",
  "#ef4444",
];

export default function AppointmentAnalytics() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="text-lg font-bold text-slate-800">
        Appointment Analytics
      </h2>

      <p className="text-sm text-slate-500 mb-6">
        Appointment status distribution
      </p>

      <ResponsiveContainer width="100%" height={320}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={110}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}