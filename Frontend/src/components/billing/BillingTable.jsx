import { Pencil, Trash2 } from "lucide-react";

import Table from "../common/Table";
import Badge from "../common/Badge";

export default function BillingTable({
  bills,
  onEdit,
  onDelete,
}) {
  const columns = [
    "Invoice ID",
    "Patient ID",
    "Appointment ID",
    "Final Amount",
    "Payment Method",
    "Payment Status",
    "Created",
    "Actions",
  ];

  return (
    <Table columns={columns}>
      {bills.map((bill) => (
        <tr
          key={bill.id}
          className="border-t hover:bg-slate-50 transition"
        >
          {/* Invoice ID */}
          <td className="px-6 py-4 font-medium">
            {bill.id}
          </td>

          {/* Patient ID */}
          <td className="px-6 py-4">
            {bill.patientId}
          </td>

          {/* Appointment ID */}
          <td className="px-6 py-4">
            {bill.appointmentId}
          </td>

          {/* Final Amount */}
          <td className="px-6 py-4 font-semibold">
            £{Number(bill.finalAmount).toFixed(2)}
          </td>

          {/* Payment Method */}
          <td className="px-6 py-4">
            {bill.paymentMethod}
          </td>

          {/* Payment Status */}
          <td className="px-6 py-4">
            <Badge
              variant={
                bill.paymentStatus === "Paid"
                  ? "success"
                  : bill.paymentStatus === "Pending"
                  ? "warning"
                  : "danger"
              }
            >
              {bill.paymentStatus}
            </Badge>
          </td>

          {/* Created Date */}
          <td className="px-6 py-4">
            {new Date(bill.createdAt).toLocaleDateString()}
          </td>

          {/* Actions */}
          <td className="px-6 py-4">
            <div className="flex justify-center gap-3">
              <button
                onClick={() => onEdit(bill)}
                className="text-blue-600 hover:text-blue-800 transition"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => onDelete(bill)}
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