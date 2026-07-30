import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", patients: 80 },
  { month: "Feb", patients: 95 },
  { month: "Mar", patients: 120 },
  { month: "Apr", patients: 110 },
  { month: "May", patients: 140 },
  { month: "Jun", patients: 160 },
  { month: "Jul", patients: 185 },
  { month: "Aug", patients: 210 },
];

export default function PatientAnalytics() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="text-lg font-bold text-slate-800">
        Patient Analytics
      </h2>

      <p className="text-sm text-slate-500 mb-6">
        Monthly patient registrations
      </p>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="patients"
            radius={[8, 8, 0, 0]}
            fill="#10b981"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}