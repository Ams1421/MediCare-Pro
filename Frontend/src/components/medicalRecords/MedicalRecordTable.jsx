import {
  FiCalendar,
  FiEdit2,
  FiFileText,
  FiTrash2,
  FiUser,
} from "react-icons/fi";

export default function MedicalRecordTable({
  medicalRecords = [],
  onEdit,
  onDelete,
}) {
  if (!medicalRecords.length) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px]">
          {/* HEADER */}
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Patient
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Doctor
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Visit Date
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Diagnosis
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Treatment
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Prescription
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Notes
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-slate-100">
            {medicalRecords.map((record) => {
              const patientName =
                record.patientName ||
                "Unnamed Patient";

              const doctorName =
                record.doctorName ||
                "Unnamed Doctor";

              return (
                <tr
                  key={record.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  {/* PATIENT */}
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
                          {record.patientId
                            ? String(
                                record.patientId
                              ).slice(0, 8)
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* DOCTOR */}
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-700">
                      {doctorName}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      ID:{" "}
                      {record.doctorId
                        ? String(
                            record.doctorId
                          ).slice(0, 8)
                        : "—"}
                    </p>
                  </td>

                  {/* VISIT DATE */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <FiCalendar
                        size={15}
                        className="text-blue-500"
                      />

                      <span>
                        {record.visitDate
                          ? new Date(
                              record.visitDate
                            ).toLocaleDateString(
                              "en-GB"
                            )
                          : "—"}
                      </span>
                    </div>
                  </td>

                  {/* DIAGNOSIS */}
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-2">
                      <FiFileText
                        size={16}
                        className="mt-0.5 shrink-0 text-indigo-500"
                      />

                      <p className="max-w-[220px] truncate text-sm font-medium text-slate-700">
                        {record.diagnosis ||
                          "—"}
                      </p>
                    </div>
                  </td>

                  {/* TREATMENT */}
                  <td className="px-6 py-4">
                    <p className="max-w-[220px] truncate text-sm text-slate-600">
                      {record.treatment ||
                        "—"}
                    </p>
                  </td>

                  {/* PRESCRIPTION */}
                  <td className="px-6 py-4">
                    <p className="max-w-[220px] truncate text-sm text-slate-600">
                      {record.prescription ||
                        "—"}
                    </p>
                  </td>

                  {/* NOTES */}
                  <td className="px-6 py-4">
                    <p className="max-w-[220px] truncate text-sm text-slate-600">
                      {record.notes ||
                        record.remarks ||
                        "—"}
                    </p>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onEdit(record)
                        }
                        title="Edit medical record"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all hover:bg-blue-100"
                      >
                        <FiEdit2 size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onDelete(record.id)
                        }
                        title="Delete medical record"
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