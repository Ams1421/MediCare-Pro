import { useMemo } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const STATUS_COLORS = {
  Completed: "#10b981",
  Scheduled: "#3b82f6",
  Cancelled: "#ef4444",
};

export default function AppointmentChart({
  appointments = [],
}) {
  const data = useMemo(() => {
    const counts = {
      Completed: 0,
      Scheduled: 0,
      Cancelled: 0,
    };

    appointments.forEach((appointment) => {
      if (!appointment?.appointmentDate) {
        return;
      }

      const appointmentDate = new Date(
        appointment.appointmentDate
      );

      if (Number.isNaN(appointmentDate.getTime())) {
        return;
      }

      // -----------------------------------------
      // NORMALIZE STATUS
      // -----------------------------------------
      const rawStatus = String(
        appointment.status ?? ""
      )
        .trim()
        .toLowerCase();

      if (rawStatus === "completed") {
        counts.Completed += 1;
      } else if (
        rawStatus === "cancelled" ||
        rawStatus === "canceled"
      ) {
        counts.Cancelled += 1;
      } else {
        // Scheduled, Pending, Confirmed, etc.
        counts.Scheduled += 1;
      }
    });

    return [
      {
        name: "Completed",
        value: counts.Completed,
      },
      {
        name: "Scheduled",
        value: counts.Scheduled,
      },
      {
        name: "Cancelled",
        value: counts.Cancelled,
      },
    ].filter((item) => item.value > 0);
  }, [appointments]);

  const totalAppointments = useMemo(() => {
    return data.reduce(
      (total, item) => total + item.value,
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
            Appointment Status
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Overall appointment distribution
          </p>
        </div>

        <div className="rounded-xl bg-blue-50 px-4 py-2 text-right">
          <p className="text-xs font-medium text-slate-500">
            Total
          </p>

          <p className="mt-1 text-lg font-bold text-blue-600">
            {totalAppointments}
          </p>
        </div>

      </div>

      {/* =========================================
          EMPTY STATE
      ========================================= */}

      {data.length === 0 ? (
        <div className="flex h-[280px] flex-col items-center justify-center">

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
            <span className="text-2xl text-slate-400">
              📅
            </span>
          </div>

          <p className="font-medium text-slate-600">
            No appointment data
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Appointment records will appear here.
          </p>

        </div>
      ) : (
        <ResponsiveContainer
          width="100%"
          height={280}
        >
          <PieChart>

            {/* =====================================
                PIE
            ===================================== */}

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="48%"
              innerRadius={62}
              outerRadius={95}
              paddingAngle={3}
              cornerRadius={6}
              labelLine={false}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={STATUS_COLORS[entry.name]}
                  stroke="#ffffff"
                  strokeWidth={3}
                />
              ))}
            </Pie>

            {/* =====================================
                CENTER TOTAL
            ===================================== */}

            <text
              x="50%"
              y="45%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-800 text-2xl font-bold"
            >
              {totalAppointments}
            </text>

            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-400 text-xs"
            >
              Appointments
            </text>

            {/* =====================================
                TOOLTIP
            ===================================== */}

            <Tooltip
              formatter={(value, name) => [
                value,
                name,
              ]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                boxShadow:
                  "0 10px 25px rgba(15, 23, 42, 0.08)",
                padding: "10px 14px",
              }}
            />

            {/* =====================================
                LEGEND
            ===================================== */}

            <Legend
              verticalAlign="bottom"
              height={30}
              iconType="circle"
              formatter={(value) => (
                <span className="text-sm font-medium text-slate-600">
                  {value}
                </span>
              )}
            />

          </PieChart>
        </ResponsiveContainer>
      )}

    </div>
  );
}