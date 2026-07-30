import { useMemo } from "react";

export default function RecentPatients({ patients = [] }) {
  const recentPatients = useMemo(() => {
    return [...patients]
      .sort((a, b) => {
        const dateA = new Date(
          a.createdAt || a.dateCreated || 0,
        ).getTime();

        const dateB = new Date(
          b.createdAt || b.dateCreated || 0,
        ).getTime();

        return dateB - dateA;
      })
      .slice(0, 5);
  }, [patients]);

  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">
          Recent Patients
        </h2>

        <span className="text-sm text-slate-500">
          Latest 5
        </span>
      </div>

      {recentPatients.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          No patients found.
        </p>
      ) : (
        <div className="space-y-3">
          {recentPatients.map((patient) => (
            <div
              key={patient.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                  {patient.firstName?.charAt(0)}
                  {patient.lastName?.charAt(0)}
                </div>

                <div>
                  <p className="font-medium text-slate-800">
                    {patient.firstName} {patient.lastName}
                  </p>

                  <p className="text-xs text-slate-500">
                    {patient.email || patient.phoneNumber || "Patient"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}