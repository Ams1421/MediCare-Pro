import {
  FiEdit2,
  FiTrash2,
  FiUser,
} from "react-icons/fi";

export default function PatientTable({
  patients = [],
  onEdit,
  onDelete,
}) {
  if (!patients.length) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Patient
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Contact
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Gender
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Blood Group
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Date of Birth
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {patients.map((patient) => {
              const fullName =
                `${patient.firstName ?? ""} ${
                  patient.lastName ?? ""
                }`.trim() || "Unnamed Patient";

              return (
                <tr
                  key={patient.id}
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
                          {fullName}
                        </p>

                        <p className="text-xs text-slate-400">
                          ID:{" "}
                          {patient.id
                            ? String(patient.id).slice(
                                0,
                                8,
                              )
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600">
                      {patient.email || "—"}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {patient.phoneNumber || "—"}
                    </p>
                  </td>

                  {/* Gender */}
                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                      {patient.gender || "—"}
                    </span>
                  </td>

                  {/* Blood Group */}
                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
                      {patient.bloodGroup || "—"}
                    </span>
                  </td>

                  {/* Date of Birth */}
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600">
                      {patient.dateOfBirth
                        ? new Date(
                            patient.dateOfBirth,
                          ).toLocaleDateString("en-GB")
                        : "—"}
                    </p>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(patient)}
                        title="Edit patient"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all hover:bg-blue-100"
                      >
                        <FiEdit2 size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onDelete(patient.id)
                        }
                        title="Delete patient"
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