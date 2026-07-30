import { AlertTriangle } from "lucide-react";

export default function LowStockAlert({
  medicines,
}) {
  const lowStockMedicines = medicines.filter(
    (medicine) =>
      medicine.stock > 0 && medicine.stock <= 20
  );

  if (lowStockMedicines.length === 0) return null;

  return (
    <div className="mt-8 rounded-2xl border border-yellow-200 bg-yellow-50 p-6">

      <div className="flex items-center gap-3">

        <AlertTriangle
          className="text-yellow-600"
          size={24}
        />

        <h2 className="text-lg font-bold text-yellow-800">
          Low Stock Alert
        </h2>

      </div>

      <ul className="mt-4 space-y-2">

        {lowStockMedicines.map((medicine) => (
          <li
            key={medicine.id}
            className="flex justify-between rounded-lg bg-white p-3 shadow-sm"
          >
            <span className="font-medium">
              {medicine.name}
            </span>

            <span className="font-semibold text-red-600">
              {medicine.stock} left
            </span>
          </li>
        ))}

      </ul>

    </div>
  );
}