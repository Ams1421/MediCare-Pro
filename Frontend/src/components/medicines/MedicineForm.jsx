import { useState } from "react";

import medicineApi from "../../api/medicineApi";

const emptyFormData = {
  name: "",
  genericName: "",
  manufacturer: "",
  unitPrice: "",
  stockQuantity: "",
  expiryDate: "",
};

function createFormData(initialData) {
  if (!initialData) {
    return emptyFormData;
  }

  return {
    name: initialData.name ?? "",
    genericName: initialData.genericName ?? "",
    manufacturer: initialData.manufacturer ?? "",
    unitPrice: initialData.unitPrice ?? "",
    stockQuantity: initialData.stockQuantity ?? "",
    expiryDate: initialData.expiryDate
      ? new Date(initialData.expiryDate)
          .toISOString()
          .slice(0, 10)
      : "",
  };
}

export default function MedicineForm({
  initialData = null,
  onSuccess,
  onCancel,
}) {
  const isEdit = Boolean(initialData?.id);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState(() =>
    createFormData(initialData),
  );

  // ==========================================
  // Handle Change
  // ==========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  // ==========================================
  // Submit
  // ==========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    // Name
    if (!formData.name.trim()) {
      setError("Please enter the medicine name.");
      return;
    }

    // Generic Name
    if (!formData.genericName.trim()) {
      setError("Please enter the generic name.");
      return;
    }

    // Manufacturer
    if (!formData.manufacturer.trim()) {
      setError("Please enter the manufacturer.");
      return;
    }

    // Unit Price
    if (
      formData.unitPrice === "" ||
      Number(formData.unitPrice) < 0
    ) {
      setError("Please enter a valid unit price.");
      return;
    }

    // Stock Quantity
    if (
      formData.stockQuantity === "" ||
      Number(formData.stockQuantity) < 0
    ) {
      setError("Please enter a valid stock quantity.");
      return;
    }

    // Expiry Date
    if (!formData.expiryDate) {
      setError("Please select the expiry date.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        name: formData.name.trim(),
        genericName: formData.genericName.trim(),
        manufacturer: formData.manufacturer.trim(),
        unitPrice: Number(formData.unitPrice),
        stockQuantity: Number(formData.stockQuantity),
        expiryDate: formData.expiryDate,
      };

      let response;

      if (isEdit) {
        response = await medicineApi.update(
          initialData.id,
          {
            id: initialData.id,
            ...payload,
          },
        );
      } else {
        response = await medicineApi.create(payload);
      }

      const result = response?.data;

      // Backend Result<T> failure
      if (result && result.success === false) {
        setError(
          result.message ||
            "Unable to save medicine.",
        );

        return;
      }

      if (onSuccess) {
        await onSuccess(result);
      }
    } catch (err) {
      console.error(
        "Failed to save medicine:",
        err,
      );

      console.error(
        "Server response:",
        err?.response?.data,
      );

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.title ||
          (err?.response?.data?.errors
            ? JSON.stringify(
                err.response.data.errors,
              )
            : "Unable to save medicine."),
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // Form
  // ==========================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* Medicine Name */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Medicine Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={saving}
          maxLength={150}
          placeholder="Enter medicine name"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* Generic Name + Manufacturer */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Generic Name */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Generic Name
          </label>

          <input
            type="text"
            name="genericName"
            value={formData.genericName}
            onChange={handleChange}
            disabled={saving}
            maxLength={100}
            placeholder="Enter generic name"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
          />
        </div>

        {/* Manufacturer */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Manufacturer
          </label>

          <input
            type="text"
            name="manufacturer"
            value={formData.manufacturer}
            onChange={handleChange}
            disabled={saving}
            maxLength={100}
            placeholder="Enter manufacturer"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
          />
        </div>
      </div>

      {/* Unit Price + Stock Quantity */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Unit Price */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Unit Price
          </label>

          <input
            type="number"
            name="unitPrice"
            value={formData.unitPrice}
            onChange={handleChange}
            disabled={saving}
            min="0"
            step="0.01"
            placeholder="0.00"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
          />
        </div>

        {/* Stock Quantity */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Stock Quantity
          </label>

          <input
            type="number"
            name="stockQuantity"
            value={formData.stockQuantity}
            onChange={handleChange}
            disabled={saving}
            min="0"
            step="1"
            placeholder="Enter stock quantity"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
          />
        </div>
      </div>

      {/* Expiry Date */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Expiry Date
        </label>

        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
          disabled={saving}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving
            ? "Saving..."
            : isEdit
              ? "Update Medicine"
              : "Create Medicine"}
        </button>
      </div>
    </form>
  );
}