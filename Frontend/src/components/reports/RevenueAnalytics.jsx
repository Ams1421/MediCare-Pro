import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", revenue: 28000 },
  { month: "Feb", revenue: 35000 },
  { month: "Mar", revenue: 42000 },
  { month: "Apr", revenue: 39000 },
  { month: "May", revenue: 48000 },
  { month: "Jun", revenue: 52000 },
  { month: "Jul", revenue: 61000 },
  { month: "Aug", revenue: 72000 },
];

export default function RevenueAnalytics() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="text-lg font-bold text-slate-800">
        Revenue Analytics
      </h2>

      <p className="text-sm text-slate-500 mb-6">
        Monthly revenue performance
      </p>

      <ResponsiveContainer width="100%" height={300}>

        <AreaChart data={data}>

          <defs>

            <linearGradient
              id="revenueColor"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
            </linearGradient>

          </defs>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#2563eb"
            fill="url(#revenueColor)"
            strokeWidth={3}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}