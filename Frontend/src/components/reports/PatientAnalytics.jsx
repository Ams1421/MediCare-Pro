import { useMemo } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

export default function PatientAnalytics({ patients = [] }) {
  const data = useMemo(() => {
    const genderCounts = {};

    patients.forEach((patient) => {
      const gender =
        patient.gender ||
        patient.sex ||
        "Not Specified";

      const normalizedGender =
        String(gender).trim();

      if (!genderCounts[normalizedGender]) {
        genderCounts[normalizedGender] = 0;
      }

      genderCounts[normalizedGender] += 1;
    });

    return Object.entries(genderCounts)
      .map(([name, value]) => ({
        name,
        value,
      }))
      .sort((a, b) => b.value - a.value);
  }, [patients]);

  const totalPatients = patients.length;

  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Patient Analytics
          </h2>

          <p className="text-sm text-slate-500">
            Patient distribution by gender
          </p>
        </div>

        <div className="rounded-xl bg-blue-50 px-4 py-2 text-right">
          <p className="text-xs text-slate-500">
            Total Patients
          </p>

          <p className="text-lg font-bold text-blue-600">
            {totalPatients}
          </p>
        </div>
      </div>

      {patients.length === 0 ? (
        <div className="flex h-[280px] items-center justify-center text-sm text-slate-500">
          No patient data available.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 20,
              left: 0,
              bottom: 10,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
            />

            <XAxis
              dataKey="name"
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            <YAxis
              allowDecimals={false}
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            <Tooltip
              cursor={{
                fill: "#f8fafc",
              }}
              formatter={(value) => [
                value,
                "Patients",
              ]}
            />

            <Bar
              dataKey="value"
              name="Patients"
              radius={[8, 8, 0, 0]}
              barSize={55}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    index === 0
                      ? "#2563eb"
                      : index === 1
                        ? "#10b981"
                        : "#8b5cf6"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}