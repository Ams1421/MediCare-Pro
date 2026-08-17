export default function TopDoctors({
  doctors = [],
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-bold text-slate-800">
        Top Doctors
      </h2>

      {doctors.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-400">
          No doctor performance data available
        </div>
      ) : (
        <div className="space-y-4">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.id || doctor.name}
              className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
            >
              <div>
                <p className="font-semibold text-slate-800">
                  #{index + 1} {doctor.name}
                </p>

                <p className="text-sm text-slate-500">
                  {doctor.appointments} appointments
                </p>
              </div>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {doctor.status || "Active"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}