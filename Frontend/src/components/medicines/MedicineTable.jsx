import {
  FiEdit2,
  FiTrash2,
  FiPackage,
  FiDollarSign,
} from "react-icons/fi";

export default function MedicineTable({
  medicines = [],
  onEdit,
  onDelete,
}) {
  if (!medicines.length) {
    return null;
  }

  const getStockStatus = (medicine) => {
    const stock =
      Number(medicine.stockQuantity ?? 0);

    const reorderLevel =
      Number(medicine.reorderLevel ?? 0);

    if (stock <= 0) {
      return {
        label: "Out of Stock",
        className:
          "bg-red-50 text-red-600",
      };
    }

    if (
      reorderLevel > 0 &&
      stock <= reorderLevel
    ) {
      return {
        label: "Low Stock",
        className:
          "bg-amber-50 text-amber-600",
      };
    }

    return {
      label: "In Stock",
      className:
        "bg-emerald-50 text-emerald-600",
    };
  };

  const getAvailabilityStatus = (
    medicine,
  ) => {
    if (medicine.isAvailable === false) {
      return {
        label: "Unavailable",
        className:
          "bg-red-50 text-red-600",
      };
    }

    return {
      label: "Available",
      className:
        "bg-emerald-50 text-emerald-600",
    };
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px]">
          {/* Header */}
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Medicine
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Generic Name
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Manufacturer
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Price
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Stock
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Expiry
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Availability
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-slate-100">
            {medicines.map((medicine) => {
              const stockStatus =
                getStockStatus(medicine);

              const availabilityStatus =
                getAvailabilityStatus(
                  medicine,
                );

              const expiryDate =
                medicine.expiryDate
                  ? new Date(
                      medicine.expiryDate,
                    )
                  : null;

              const isExpired =
                expiryDate &&
                !Number.isNaN(
                  expiryDate.getTime(),
                ) &&
                expiryDate <
                  new Date();

              return (
                <tr
                  key={medicine.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  {/* Medicine */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <FiPackage
                          size={19}
                        />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {medicine.name ||
                            "Unnamed Medicine"}
                        </p>

                        <p className="text-xs text-slate-400">
                          ID:{" "}
                          {medicine.id
                            ? String(
                                medicine.id,
                              ).slice(0, 8)
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Generic Name */}
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">
                      {medicine.genericName ||
                        "—"}
                    </p>

                    {medicine.strength && (
                      <p className="mt-1 text-xs text-slate-400">
                        {medicine.strength}
                      </p>
                    )}
                  </td>

                  {/* Manufacturer */}
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">
                      {medicine.manufacturer ||
                        "—"}
                    </p>

                    {medicine.category && (
                      <p className="mt-1 text-xs text-slate-400">
                        {medicine.category}
                      </p>
                    )}
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <FiDollarSign
                        size={15}
                        className="text-slate-400"
                      />

                      <span className="text-sm font-semibold text-slate-700">
                        {Number(
                          medicine.unitPrice ??
                            0,
                        ).toFixed(2)}
                      </span>
                    </div>
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        {medicine.stockQuantity ??
                          0}
                      </p>

                      <span
                        className={`mt-1 inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${stockStatus.className}`}
                      >
                        {stockStatus.label}
                      </span>
                    </div>
                  </td>

                  {/* Expiry */}
                  <td className="px-6 py-4">
                    <p
                      className={`text-sm font-medium ${
                        isExpired
                          ? "text-red-600"
                          : "text-slate-600"
                      }`}
                    >
                      {expiryDate &&
                      !Number.isNaN(
                        expiryDate.getTime(),
                      )
                        ? expiryDate.toLocaleDateString(
                            "en-GB",
                          )
                        : "—"}
                    </p>

                    {isExpired && (
                      <p className="mt-1 text-xs font-medium text-red-500">
                        Expired
                      </p>
                    )}
                  </td>

                  {/* Availability */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-lg px-3 py-1.5 text-xs font-semibold ${availabilityStatus.className}`}
                    >
                      {
                        availabilityStatus.label
                      }
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onEdit(medicine)
                        }
                        title="Edit medicine"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all hover:bg-blue-100"
                      >
                        <FiEdit2
                          size={16}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onDelete(
                            medicine.id,
                          )
                        }
                        title="Delete medicine"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition-all hover:bg-red-100"
                      >
                        <FiTrash2
                          size={16}
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}