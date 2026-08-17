import {
  FiEdit2,
  FiTrash2,
  FiCalendar,
  FiUser,
} from "react-icons/fi";

function formatDate(date) {
  if (!date) {
    return "—";
  }

  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getPatientName(appointment) {
  return (
    appointment.patientName ||
    appointment.patient?.fullName ||
    [
      appointment.patient?.firstName,
      appointment.patient?.lastName,
    ]
      .filter(Boolean)
      .join(" ") ||
    "—"
  );
}

function getDoctorName(appointment) {
  return (
    appointment.doctorName ||
    appointment.doctor?.fullName ||
    [
      appointment.doctor?.firstName,
      appointment.doctor?.lastName,
    ]
      .filter(Boolean)
      .join(" ") ||
    "—"
  );
}

function getDepartmentName(appointment) {
  return (
    appointment.departmentName ||
    appointment.department?.name ||
    "—"
  );
}

export default function AppointmentTable({
  appointments = [],
  onEdit,
  onDelete,
  loading = false,
}) {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Loading appointments...
        </p>
      </div>
    );
  }

  if (!appointments.length) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          {/* Header */}
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Patient
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Doctor
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Department
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Date
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Reason
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-slate-100">
            {appointments.map((appointment) => {
              const patientName =
                getPatientName(appointment);

              const doctorName =
                getDoctorName(appointment);

              const departmentName =
                getDepartmentName(appointment);

              return (
                <tr
                  key={appointment.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  {/* Patient */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <FiUser size={19} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {patientName}
                        </p>

                        <p className="text-xs text-slate-400">
                          ID:{" "}
                          {appointment.patientId
                            ? String(
                                appointment.patientId,
                              ).slice(0, 8)
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Doctor */}
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-700">
                      {doctorName}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Doctor
                    </p>
                  </td>

                  {/* Department */}
                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600">
                      {departmentName}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                        <FiCalendar size={15} />
                      </div>

                      <p className="text-sm text-slate-600">
                        {formatDate(
                          appointment.appointmentDate,
                        )}
                      </p>
                    </div>
                  </td>

                  {/* Reason */}
                  <td className="px-6 py-4">
                    <p className="max-w-[220px] truncate text-sm text-slate-600">
                      {appointment.reason || "—"}
                    </p>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        appointment.status ===
                        "Completed"
                          ? "bg-green-50 text-green-600"
                          : appointment.status ===
                            "Cancelled"
                          ? "bg-red-50 text-red-600"
                          : appointment.status ===
                            "InProgress"
                          ? "bg-yellow-50 text-yellow-600"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {appointment.status || "—"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onEdit(appointment)
                        }
                        title="Edit appointment"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all hover:bg-blue-100"
                      >
                        <FiEdit2 size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onDelete(appointment)
                        }
                        title="Delete appointment"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition-all hover:bg-red-100"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}