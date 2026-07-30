import { useMemo } from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function RevenueChart({ bills = [] }) {
  const data = useMemo(() => {
    const monthlyRevenue = {};

    bills.forEach((bill) => {
      if (
        !bill.createdAt ||
        bill.paymentStatus?.toLowerCase() !== "paid"
      ) {
        return;
      }

      const date = new Date(bill.createdAt);

      if (Number.isNaN(date.getTime())) {
        return;
      }

      const month = date.toLocaleString("en-GB", {
        month: "short",
      });

      const year = date.getFullYear();

      const key = `${year}-${date.getMonth()}`;

      if (!monthlyRevenue[key]) {
        monthlyRevenue[key] = {
          month,
          year,
          revenue: 0,
          monthIndex: date.getMonth(),
        };
      }

      monthlyRevenue[key].revenue += Number(
        bill.finalAmount || 0,
      );
    });

    return Object.values(monthlyRevenue)
      .sort((a, b) => {
        if (a.year !== b.year) {
          return a.year - b.year;
        }

        return a.monthIndex - b.monthIndex;
      })
      .slice(-7)
      .map((item) => ({
        month: item.month,
        revenue: Number(item.revenue.toFixed(2)),
      }));
  }, [bills]);

  return (
    <div className="h-full rounded-2xl bg-white p-6 shadow-sm">
      {/* Card Header */}
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Revenue Overview
        </h2>

        <p className="text-sm text-slate-500">
          Monthly paid revenue
        </p>
      </div>

      {data.length === 0 ? (
        <div className="flex h-[250px] items-center justify-center text-sm text-slate-500">
          No revenue data available.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="revenueGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#2563eb"
                  stopOpacity={0.8}
                />

                <stop
                  offset="95%"
                  stopColor="#2563eb"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
            />

            <XAxis dataKey="month" />

            <YAxis
              tickFormatter={(value) =>
                `£${value.toLocaleString("en-GB")}`
              }
            />

            <Tooltip
              formatter={(value) => [
                `£${Number(value).toLocaleString("en-GB", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`,
                "Revenue",
              ]}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={3}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}