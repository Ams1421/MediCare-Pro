import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#10b981",
  "#3b82f6",
  "#ef4444",
  "#f59e0b",
];

export default function AppointmentAnalytics({
  appointments = [],
}) {
  const statusData = appointments.reduce((result, appointment) => {
    const status =
      appointment.status?.trim() || "Unknown";

    const existing = result.find(
      (item) => item.name === status
    );

    if (existing) {
      existing.value += 1;
    } else {
      result.push({
        name: status,
        value: 1,
      });
    }

    return result;
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-800">
        Appointment Analytics
      </h2>

      <p className="mb-6 text-sm text-slate-500">
        Appointment status distribution
      </p>

      {statusData.length === 0 ? (
        <div className="flex h-[320px] items-center justify-center text-sm text-slate-400">
          No appointment data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >
              {statusData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}