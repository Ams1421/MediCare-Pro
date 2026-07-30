export default function TopDoctors() {
  const doctors = [
    {
      name: "Dr. Sarah Wilson",
      appointments: 145,
    },
    {
      name: "Dr. James Brown",
      appointments: 132,
    },
    {
      name: "Dr. Emily Davis",
      appointments: 120,
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-lg font-bold text-slate-800">
        Top Doctors
      </h2>

      <div className="space-y-4">
        {doctors.map((doctor, index) => (
          <div
            key={doctor.name}
            className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
          >
            <div>
              <p className="font-semibold">
                #{index + 1} {doctor.name}
              </p>

              <p className="text-sm text-slate-500">
                {doctor.appointments} appointments
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              Active
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}