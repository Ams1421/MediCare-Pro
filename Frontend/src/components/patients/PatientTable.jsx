import { Pencil, Trash2 } from "lucide-react";

import Table from "../common/Table";

export default function PatientTable({
  patients,
  onEdit,
  onDelete,
}) {
  const columns = [
    "Patient ID",
    "Name",
    "Gender",
    "Phone",
    "Email",
    "Address",
    "Actions",
  ];

  return (
    <Table columns={columns}>
      {patients.map((patient) => (
        <tr
          key={patient.id}
          className="border-t hover:bg-slate-50 transition"
        >
          <td className="px-6 py-4">
            {patient.id}
          </td>

          <td className="px-6 py-4 font-medium">
            {patient.firstName} {patient.lastName}
          </td>

          <td className="px-6 py-4">
            {patient.gender}
          </td>

          <td className="px-6 py-4">
            {patient.phoneNumber}
          </td>

          <td className="px-6 py-4">
            {patient.email}
          </td>

          <td className="px-6 py-4">
            {patient.address}
          </td>

          <td className="px-6 py-4">
            <div className="flex justify-center gap-3">

              <button
                onClick={() => onEdit(patient)}
                className="text-blue-600 hover:text-blue-800 transition"
                title="Edit Patient"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => onDelete(patient.id)}
                className="text-red-600 hover:text-red-800 transition"
                title="Delete Patient"
              >
                <Trash2 size={18} />
              </button>

            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
}