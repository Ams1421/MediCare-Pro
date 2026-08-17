import { useState } from "react";

import { departmentApi } from "../../api/departmentApi";

const EMPTY_FORM = {
  name: "",
  description: "",
};

function getInitialFormData(department) {
  if (!department) {
    return EMPTY_FORM;
  }

  return {
    name: department.name ?? "",
    description: department.description ?? "",
  };
}

export default function DepartmentForm({
  department = null,
  onSaved,
  onCancel,
}) {
  const isEditing = Boolean(department?.id);

  const [formData, setFormData] = useState(() =>
    getInitialFormData(department),
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // HANDLE CHANGE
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
  // SUBMIT
  // ==========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
    };

    // ==========================================
    // VALIDATION
    // ==========================================

    if (!payload.name) {
      setError("Department name is required.");
      return;
    }

    try {
      setLoading(true);

      // ========================================
      // UPDATE
      // ========================================

      if (isEditing) {
        await departmentApi.update(department.id, {
          id: department.id,
          ...payload,
        });
      }

      // ========================================
      // CREATE
      // ========================================

      else {
        await departmentApi.create(payload);
      }

      // ========================================
      // SUCCESS
      // ========================================

      if (onSaved) {
        await onSaved();
      }
    } catch (err) {
      console.error(
        isEditing
          ? "Failed to update department:"
          : "Failed to create department:",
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
            : isEditing
              ? "Unable to update department."
              : "Unable to create department."),
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FORM
  // ==========================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* ERROR */}
      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* DEPARTMENT NAME */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Department Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={loading}
          maxLength={150}
          placeholder="Enter department name"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* DESCRIPTION */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          disabled={loading}
          maxLength={500}
          rows={5}
          placeholder="Enter department description"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* BUTTONS */}
      <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? isEditing
              ? "Updating..."
              : "Creating..."
            : isEditing
              ? "Update Department"
              : "Create Department"}
        </button>
      </div>
    </form>
  );
}