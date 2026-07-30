import { Pencil, Trash2 } from "lucide-react";

import Table from "../common/Table";

export default function MedicalRecordTable({
  medicalRecords,
  onEdit,
  onDelete,
}) {
  const columns = [
    "Patient",
    "Doctor",
    "Appointment",
    "Diagnosis",
    "Treatment",
    "Created",
    "Actions",
  ];

  return (
    <Table columns={columns}>
      {medicalRecords.map((record) => (
        <tr
          key={record.id}
          className="border-t hover:bg-slate-50 transition"
        >
          {/* Patient */}
          <td className="px-6 py-4 font-medium">
            {record.patientName ??
              record.patient ??
              record.patientId}
          </td>

          {/* Doctor */}
          <td className="px-6 py-4">
            {record.doctorName ??
              record.doctor ??
              record.doctorId}
          </td>

          {/* Appointment */}
          <td className="px-6 py-4">
            {record.appointmentId}
          </td>

          {/* Diagnosis */}
          <td className="px-6 py-4">
            {record.diagnosis}
          </td>

          {/* Treatment */}
          <td className="px-6 py-4">
            {record.treatment}
          </td>

          {/* Created Date */}
          <td className="px-6 py-4">
            {record.createdAt
              ? new Date(record.createdAt).toLocaleDateString()
              : "-"}
          </td>

          {/* Actions */}
          <td className="px-6 py-4">
            <div className="flex justify-center gap-3">
              <button
                onClick={() => onEdit(record)}
                className="text-blue-600 hover:text-blue-800 transition"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => onDelete(record)}
                className="text-red-600 hover:text-red-800 transition"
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