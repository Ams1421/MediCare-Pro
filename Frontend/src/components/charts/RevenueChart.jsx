import { useMemo } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function RevenueChart({ bills = [] }) {
  const data = useMemo(() => {
    const dailyRevenue = {};

    bills.forEach((bill) => {
      // -----------------------------------------
      // GET PAYMENT DATE
      // -----------------------------------------

      const dateValue =
        bill.paymentDate ||
        bill.createdAt ||
        bill.updatedAt;

      if (!dateValue) {
        return;
      }

      const date = new Date(dateValue);

      if (Number.isNaN(date.getTime())) {
        return;
      }

      // -----------------------------------------
      // ONLY PAID BILLS
      // -----------------------------------------

      const status = String(
        bill.status ||
          bill.paymentStatus ||
          ""
      )
        .trim()
        .toLowerCase();

      if (status !== "paid") {
        return;
      }

      // -----------------------------------------
      // GET PAID AMOUNT
      // -----------------------------------------

      const amount = Number(
        bill.paidAmount ??
          bill.finalAmount ??
          bill.amount ??
          0
      );

      if (!amount || amount <= 0) {
        return;
      }

      // -----------------------------------------
      // GROUP BY DATE
      // -----------------------------------------

      const year = date.getFullYear();
      const month = String(
        date.getMonth() + 1
      ).padStart(2, "0");

      const day = String(
        date.getDate()
      ).padStart(2, "0");

      const key = `${year}-${month}-${day}`;

      if (!dailyRevenue[key]) {
        dailyRevenue[key] = {
          date: key,
          displayDate: date.toLocaleDateString(
            "en-IN",
            {
              day: "2-digit",
              month: "short",
            }
          ),
          revenue: 0,
        };
      }

      dailyRevenue[key].revenue += amount;
    });

    // -----------------------------------------
    // SORT BY DATE
    // -----------------------------------------

    return Object.values(dailyRevenue)
      .sort(
        (a, b) =>
          new Date(a.date) -
          new Date(b.date)
      )
      .slice(-10)
      .map((item) => ({
        ...item,
        revenue: Number(
          item.revenue.toFixed(2)
        ),
      }));
  }, [bills]);

  // -----------------------------------------
  // TOTAL REVENUE
  // -----------------------------------------

  const totalRevenue = useMemo(() => {
    return data.reduce(
      (sum, item) =>
        sum + item.revenue,
      0
    );
  }, [data]);

  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* =========================================
          HEADER
      ========================================= */}

      <div className="mb-5 flex items-start justify-between">

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Revenue Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Daily paid revenue
          </p>
        </div>

        {/* TOTAL PAID */}

        <div className="rounded-xl bg-emerald-50 px-4 py-2 text-right">

          <p className="text-xs font-medium text-slate-500">
            Total Paid
          </p>

          <p className="mt-1 text-lg font-bold text-emerald-600">
            ₹
            {totalRevenue.toLocaleString(
              "en-IN",
              {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
              }
            )}
          </p>

        </div>

      </div>

      {/* =========================================
          EMPTY STATE
      ========================================= */}

      {data.length === 0 ? (
        <div className="flex h-[280px] flex-col items-center justify-center">

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
            <span className="text-2xl">
              ₹
            </span>
          </div>

          <p className="font-medium text-slate-600">
            No revenue data
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Paid billing records will appear here.
          </p>

        </div>
      ) : (
        <ResponsiveContainer
          width="100%"
          height={280}
        >
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 5,
              bottom: 5,
            }}
          >

            {/* =====================================
                GRID
            ===================================== */}

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
              vertical={false}
            />

            {/* =====================================
                X AXIS
            ===================================== */}

            <XAxis
              dataKey="displayDate"
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />

            {/* =====================================
                Y AXIS
            ===================================== */}

            <YAxis
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) =>
                `₹${value.toLocaleString(
                  "en-IN"
                )}`
              }
            />

            {/* =====================================
                TOOLTIP
            ===================================== */}

            <Tooltip
              cursor={{
                fill: "#f8fafc",
              }}
              formatter={(value) => [
                `₹${Number(
                  value
                ).toLocaleString(
                  "en-IN",
                  {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2,
                  }
                )}`,
                "Revenue",
              ]}
              labelFormatter={(label) =>
                `Date: ${label}`
              }
              contentStyle={{
                borderRadius: "12px",
                border:
                  "1px solid #e2e8f0",
                boxShadow:
                  "0 10px 25px rgba(15, 23, 42, 0.08)",
                padding: "10px 14px",
              }}
            />

            {/* =====================================
                BAR
            ===================================== */}

            <Bar
              dataKey="revenue"
              name="Revenue"
              fill="#2563eb"
              radius={[
                8,
                8,
                0,
                0,
              ]}
              maxBarSize={55}
            />

          </BarChart>
        </ResponsiveContainer>
      )}

    </div>
  );
}