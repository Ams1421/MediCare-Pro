export default function DepartmentPerformance() {
  const departments = [
    {
      name: "Cardiology",
      patients: 210,
      revenue: "£18,000",
    },
    {
      name: "Neurology",
      patients: 165,
      revenue: "£15,200",
    },
    {
      name: "Orthopedics",
      patients: 185,
      revenue: "£16,800",
    },
    {
      name: "Pediatrics",
      patients: 230,
      revenue: "£19,500",
    },
  ];

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-lg font-bold text-slate-800">
        Department Performance
      </h2>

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
              Revenue
            </th>
          </tr>
        </thead>

        <tbody>
          {departments.map((dept) => (
            <tr
              key={dept.name}
              className="border-t hover:bg-slate-50"
            >
              <td className="px-4 py-3">
                {dept.name}
              </td>

              <td className="px-4 py-3">
                {dept.patients}
              </td>

              <td className="px-4 py-3 font-semibold">
                {dept.revenue}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}