import {
  FiEdit2,
  FiTrash2,
  FiUser,
} from "react-icons/fi";

export default function DoctorTable({
  doctors,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Doctor
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Specialization
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Department
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Contact
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Fee
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Experience
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {doctors.map((doctor) => (
              <tr
                key={doctor.id}
                className="transition hover:bg-slate-50/70"
              >
                {/* Doctor */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <FiUser size={20} />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800">
                        {doctor.fullName ||
                          `${doctor.firstName ?? ""} ${doctor.lastName ?? ""}`.trim()}
                      </p>

                      <p className="text-xs text-slate-400">
                        {doctor.gender || "—"}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Specialization */}
                <td className="px-6 py-5">
                  <p className="text-sm font-medium text-slate-700">
                    {doctor.specialization || "—"}
                  </p>
                </td>

                {/* Department */}
                <td className="px-6 py-5">
                  <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                    {doctor.departmentName || "—"}
                  </span>
                </td>

                {/* Contact */}
                <td className="px-6 py-5">
                  <p className="text-sm text-slate-700">
                    {doctor.email || "—"}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {doctor.phoneNumber || "No phone"}
                  </p>
                </td>

                {/* Fee */}
                <td className="px-6 py-5">
                  <p className="text-sm font-semibold text-slate-700">
                    £
                    {Number(
                      doctor.consultationFee || 0
                    ).toLocaleString("en-GB", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </td>

                {/* Experience */}
                <td className="px-6 py-5">
                  <p className="text-sm text-slate-700">
                    {doctor.experienceYears ?? 0} years
                  </p>
                </td>

                {/* Status */}
                <td className="px-6 py-5">
                  {doctor.isAvailable ? (
                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                      Available
                    </span>
                  ) : (
                    <span className="inline-flex rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
                      Unavailable
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-5">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(doctor)}
                      className="rounded-lg p-2.5 text-blue-600 transition hover:bg-blue-50"
                      title="Edit doctor"
                    >
                      <FiEdit2 size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(doctor.id)}
                      className="rounded-lg p-2.5 text-red-600 transition hover:bg-red-50"
                      title="Delete doctor"
                    >
                      <FiTrash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {doctors.length === 0 && (
        <div className="px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-500">
            No doctors found.
          </p>
        </div>
      )}
    </div>
  );
}