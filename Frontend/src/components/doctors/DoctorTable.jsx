import { Pencil, Trash2 } from "lucide-react";

import Table from "../common/Table";

export default function DoctorTable({
  doctors,
  onEdit,
  onDelete,
}) {
  const columns = [
    "Doctor",
    "Email",
    "Phone",
    "Specialization",
    "Qualification",
    "Experience",
    "Consultation Fee",
    "Actions",
  ];

  return (
    <Table columns={columns}>
      {doctors.map((doctor) => (
        <tr
          key={doctor.id}
          className="border-t transition hover:bg-slate-50"
        >
          {/* Doctor Name */}
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                {doctor.firstName?.charAt(0)}
                {doctor.lastName?.charAt(0)}
              </div>

              <div>
                <p className="font-medium">
                  Dr. {doctor.firstName} {doctor.lastName}
                </p>

                <p className="text-xs text-slate-500">
                  {doctor.departmentName ?? "-"}
                </p>
              </div>
            </div>
          </td>

          {/* Email */}
          <td className="px-6 py-4">
            {doctor.email}
          </td>

          {/* Phone */}
          <td className="px-6 py-4">
            {doctor.phoneNumber}
          </td>

          {/* Specialization */}
          <td className="px-6 py-4">
            {doctor.specialization}
          </td>

          {/* Qualification */}
          <td className="px-6 py-4">
            {doctor.qualification}
          </td>

          {/* Experience */}
          <td className="px-6 py-4">
            {doctor.experienceYears} Years
          </td>

          {/* Consultation Fee */}
          <td className="px-6 py-4">
            ₹{doctor.consultationFee}
          </td>

          {/* Actions */}
          <td className="px-6 py-4">
            <div className="flex justify-center gap-3">
              <button
                onClick={() => onEdit(doctor)}
                className="text-blue-600 transition hover:text-blue-800"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => onDelete(doctor)}
                className="text-red-600 transition hover:text-red-800"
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