import {
  FiHome,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

export default function DepartmentTable({
  departments = [],
  loading,
  onEdit,
  onDelete,
}) {
  // ==========================================
  // Loading
  // ==========================================

  if (loading) {
    return (
      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-sm">
        <div className="flex items-center justify-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

          <p className="text-sm font-medium text-slate-500">
            Loading departments...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // Empty
  // ==========================================

  if (!departments.length) {
    return null;
  }

  // ==========================================
  // Table
  // ==========================================

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          {/* HEADER */}
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Department
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Description
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-slate-100">
            {departments.map((department) => (
              <tr
                key={department.id}
                className="transition-colors hover:bg-slate-50/70"
              >
                {/* DEPARTMENT */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <FiHome size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {department.name ||
                          "Unnamed Department"}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        ID:{" "}
                        {department.id
                          ? String(
                              department.id,
                            ).slice(0, 8)
                          : "—"}
                      </p>
                    </div>
                  </div>
                </td>

                {/* DESCRIPTION */}
                <td className="px-6 py-4">
                  <p className="max-w-xl truncate text-sm text-slate-600">
                    {department.description ||
                      "No description available."}
                  </p>
                </td>

                {/* ACTIONS */}
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    {/* EDIT */}
                    <button
                      type="button"
                      onClick={() =>
                        onEdit(department)
                      }
                      title="Edit department"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all hover:bg-blue-100"
                    >
                      <FiEdit2 size={16} />
                    </button>

                    {/* DELETE */}
                    <button
                      type="button"
                      onClick={() =>
                        onDelete(department.id)
                      }
                      title="Delete department"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition-all hover:bg-red-100"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}