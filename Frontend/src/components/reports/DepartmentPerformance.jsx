export default function DepartmentPerformance({
  departments = [],
}) {
  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-bold text-slate-800">
        Department Performance
      </h2>

      {departments.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-400">
          No department data available
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-3 text-left">
                  Department
                </th>

                <th className="px-4 py-3 text-left">
                  Patients
                </th>

                <th className="px-4 py-3 text-left">
                  Appointments
                </th>

                <th className="px-4 py-3 text-left">
                  Revenue
                </th>
              </tr>
            </thead>

            <tbody>
              {departments.map((department) => (
                <tr
                  key={department.id || department.name}
                  className="border-t hover:bg-slate-50"
                >
                  <td className="px-4 py-3 font-medium text-slate-700">
                    {department.name}
                  </td>

                  <td className="px-4 py-3 text-slate-600">
                    {department.patients}
                  </td>

                  <td className="px-4 py-3 text-slate-600">
                    {department.appointments}
                  </td>

                  <td className="px-4 py-3 font-semibold text-slate-700">
                    ₹{Number(
                      department.revenue || 0
                    ).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}