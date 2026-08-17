import { useState } from "react";
import { doctorApi } from "../../api/doctorApi";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  specialization: "",
  gender: "",
  consultationFee: "",
  experienceYears: "",
  dateOfJoining: "",
  isAvailable: true,
  departmentId: "",
};

export default function DoctorForm({
  initialData = null,
  departments = [],
  onSuccess,
  onCancel,
}) {
  const isEdit = Boolean(initialData);

  // =========================
  // Form State
  // =========================

  const [formData, setFormData] = useState(() => {
    if (!initialData) {
      return initialForm;
    }

    return {
      firstName: initialData.firstName ?? "",
      lastName: initialData.lastName ?? "",
      email: initialData.email ?? "",
      phoneNumber: initialData.phoneNumber ?? "",
      specialization: initialData.specialization ?? "",
      gender: initialData.gender ?? "",
      consultationFee: initialData.consultationFee ?? "",
      experienceYears: initialData.experienceYears ?? "",
      dateOfJoining: initialData.dateOfJoining
        ? initialData.dateOfJoining.substring(0, 10)
        : "",
      isAvailable: initialData.isAvailable ?? true,
      departmentId: initialData.departmentId ?? "",
    };
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // Handle Input Changes
  // =========================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // =========================
  // Submit
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phoneNumber: formData.phoneNumber.trim() || null,
        specialization: formData.specialization.trim(),
        gender: formData.gender,
        consultationFee: Number(formData.consultationFee),
        experienceYears: Number(formData.experienceYears),

        dateOfJoining: formData.dateOfJoining
          ? `${formData.dateOfJoining}T00:00:00`
          : null,

        isAvailable: formData.isAvailable,

        departmentId: formData.departmentId,
      };

      console.log(
        isEdit
          ? "Updating doctor:"
          : "Creating doctor:",
        payload
      );

      // =========================
      // Update
      // =========================

      if (isEdit) {
        await doctorApi.update(
          initialData.id,
          payload
        );
      }

      // =========================
      // Create
      // =========================

      else {
        await doctorApi.create(payload);
      }

      onSuccess?.();

    } catch (err) {
      console.error("Doctor save error:", err);

      const responseData = err.response?.data;

      console.error(
        "Backend error response:",
        responseData
      );

      setError(
        responseData?.message ||
          responseData?.title ||
          responseData?.errors
            ? JSON.stringify(responseData.errors)
            : `Unable to ${
                isEdit ? "update" : "create"
              } doctor.`
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* Error */}

      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* First Name / Last Name */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            First Name
          </label>

          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Last Name
          </label>

          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

      </div>

      {/* Email / Phone */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="doctor@example.com"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Phone Number
          </label>

          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter phone number"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

      </div>

      {/* Specialization / Gender */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Specialization
          </label>

          <input
            type="text"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            placeholder="e.g. Cardiologist"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Gender
          </label>

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
          >
            <option value="">
              Select gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>

            <option value="Other">
              Other
            </option>
          </select>
        </div>

      </div>

      {/* Fee / Experience */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Consultation Fee
          </label>

          <input
            type="number"
            name="consultationFee"
            value={formData.consultationFee}
            onChange={handleChange}
            placeholder="Enter consultation fee"
            min="0"
            step="0.01"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Experience Years
          </label>

          <input
            type="number"
            name="experienceYears"
            value={formData.experienceYears}
            onChange={handleChange}
            placeholder="Years of experience"
            min="0"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

      </div>

      {/* Date / Department */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Date of Joining
          </label>

          <input
            type="date"
            name="dateOfJoining"
            value={formData.dateOfJoining}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Department
          </label>

          <select
            name="departmentId"
            value={formData.departmentId}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
          >
            <option value="">
              Select department
            </option>

            {departments.map((department) => (
              <option
                key={department.id}
                value={department.id}
              >
                {department.name}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Availability */}

      <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">

        <input
          type="checkbox"
          name="isAvailable"
          checked={formData.isAvailable}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-300 text-blue-600"
        />

        <div>
          <p className="text-sm font-semibold text-slate-700">
            Doctor Available
          </p>

          <p className="text-xs text-slate-500">
            Mark whether this doctor is currently available.
          </p>
        </div>

      </div>

      {/* Buttons */}

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? isEdit
              ? "Updating..."
              : "Creating..."
            : isEdit
              ? "Update Doctor"
              : "Create Doctor"}
        </button>

      </div>
    </form>
  );
}