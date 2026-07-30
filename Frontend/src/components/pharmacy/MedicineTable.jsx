import { Pencil, Trash2 } from "lucide-react";

import Table from "../common/Table";
import Badge from "../common/Badge";

export default function MedicineTable({
  medicines,
  onEdit,
  onDelete,
}) {
  const columns = [
    "Medicine",
    "Category",
    "Manufacturer",
    "Supplier",
    "Stock",
    "Unit Price",
    "Expiry Date",
    "Status",
    "Actions",
  ];

  const getStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 20) return "Low Stock";
    return "In Stock";
  };

  return (
    <Table columns={columns}>
      {medicines.map((medicine) => {
        const status = getStatus(medicine.quantityInStock);

        return (
          <tr
            key={medicine.id}
            className="border-t hover:bg-slate-50 transition"
          >
            {/* Medicine */}
            <td className="px-6 py-4 font-medium">
              {medicine.name}
            </td>

            {/* Category */}
            <td className="px-6 py-4">
              {medicine.category}
            </td>

            {/* Manufacturer */}
            <td className="px-6 py-4">
              {medicine.manufacturer}
            </td>

            {/* Supplier */}
            <td className="px-6 py-4">
              {medicine.supplierName}
            </td>

            {/* Stock */}
            <td
              className={`px-6 py-4 font-semibold ${
                medicine.quantityInStock <= 20
                  ? "text-red-600"
                  : "text-slate-700"
              }`}
            >
              {medicine.quantityInStock}
            </td>

            {/* Unit Price */}
            <td className="px-6 py-4">
              £{Number(medicine.unitPrice).toFixed(2)}
            </td>

            {/* Expiry */}
            <td className="px-6 py-4">
              {medicine.expiryDate
                ? new Date(medicine.expiryDate).toLocaleDateString("en-GB")
                : "-"}
            </td>

            {/* Status */}
            <td className="px-6 py-4">
              <Badge
                variant={
                  status === "In Stock"
                    ? "success"
                    : status === "Low Stock"
                    ? "warning"
                    : "danger"
                }
              >
                {status}
              </Badge>
            </td>

            {/* Actions */}
            <td className="px-6 py-4">
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => onEdit(medicine)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Pencil size={18} />
                </button>

                <button
                  onClick={() => onDelete(medicine)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </td>
          </tr>
        );
      })}
    </Table>
  );
}