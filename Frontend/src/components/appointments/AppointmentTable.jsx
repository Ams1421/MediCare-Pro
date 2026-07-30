import { Pencil, Trash2 } from "lucide-react";

import Table from "../common/Table";
import Badge from "../common/Badge";

export default function AppointmentTable({
  appointments,
  onEdit,
  onDelete,
}) {
  const columns = [
    "Patient",
    "Doctor",
    "Appointment Date",
    "Reason",
    "Status",
    "Actions",
  ];

  return (
    <Table columns={columns}>
      {appointments.map((appointment) => (
        <tr
          key={appointment.id}
          className="border-t hover:bg-slate-50 transition"
        >
          {/* Patient */}
          <td className="px-6 py-4 font-medium">
            {appointment.patientName}
          </td>

          {/* Doctor */}
          <td className="px-6 py-4">
            {appointment.doctorName}
          </td>

          {/* Appointment Date */}
          <td className="px-6 py-4">
            {new Date(
              appointment.appointmentDate,
            ).toLocaleString()}
          </td>

          {/* Reason */}
          <td className="px-6 py-4">
            {appointment.reason}
          </td>

          {/* Status */}
          <td className="px-6 py-4">
            <Badge
              variant={
                appointment.status === "Completed"
                  ? "success"
                  : appointment.status === "Scheduled"
                    ? "warning"
                    : "danger"
              }
            >
              {appointment.status}
            </Badge>
          </td>

          {/* Actions */}
          <td className="px-6 py-4">
            <div className="flex justify-center gap-3">
              <button
                onClick={() => onEdit(appointment)}
                className="text-blue-600 hover:text-blue-800 transition"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => onDelete(appointment)}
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