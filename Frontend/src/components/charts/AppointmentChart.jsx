import { useMemo } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

export default function AppointmentChart({
  appointments = [],
}) {
  const data = useMemo(() => {
    const counts = {
      Completed: 0,
      Scheduled: 0,
      Cancelled: 0,
    };

    const today = new Date();

    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    const tomorrowStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1,
    );

    appointments.forEach((appointment) => {
      if (!appointment.appointmentDate) {
        return;
      }

      const appointmentDate = new Date(
        appointment.appointmentDate,
      );

      if (Number.isNaN(appointmentDate.getTime())) {
        return;
      }

      if (
        appointmentDate >= todayStart &&
        appointmentDate < tomorrowStart
      ) {
        const status = appointment.status;

        if (status === "Completed") {
          counts.Completed += 1;
        } else if (status === "Cancelled") {
          counts.Cancelled += 1;
        } else {
          counts.Scheduled += 1;
        }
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

  return (
    <div className="h-full rounded-2xl bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-800">
          Appointment Status
        </h2>

        <p className="text-sm text-slate-500">
          Today's distribution
        </p>
      </div>

      {data.length === 0 ? (
        <div className="flex h-[250px] items-center justify-center text-sm text-slate-500">
          No appointments scheduled today.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
              label
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={
                    entry.name === "Completed"
                      ? "#22c55e"
                      : entry.name === "Scheduled"
                        ? "#f59e0b"
                        : "#ef4444"
                  }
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