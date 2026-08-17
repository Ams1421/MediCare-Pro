import { useState } from "react";

const createInitialForm = (appointment) => {
  if (!appointment) {
    return {
      patientId: "",
      doctorId: "",
      appointmentDate: "",
      reason: "",
      symptoms: "",
      diagnosis: "",
      prescription: "",
      notes: "",
      status: "Scheduled",
    };
  }

  return {
    patientId: appointment.patientId || "",
    doctorId: appointment.doctorId || "",
    appointmentDate: appointment.appointmentDate
      ? appointment.appointmentDate.slice(0, 16)
      : "",
    reason: appointment.reason || "",
    symptoms: appointment.symptoms || "",
    diagnosis: appointment.diagnosis || "",
    prescription: appointment.prescription || "",
    notes: appointment.notes || "",
    status: appointment.status || "Scheduled",
  };
};

export default function AppointmentForm({
  appointment,
  patients = [],
  doctors = [],
  onSubmit,
  onCancel,
  loading = false,
}) {
  const isEdit = Boolean(appointment);

  const [form, setForm] = useState(() =>
    createInitialForm(appointment),
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.patientId) {
      alert("Please select a patient.");
      return;
    }

    if (!form.doctorId) {
      alert("Please select a doctor.");
      return;
    }

    if (!form.appointmentDate) {
      alert(
        "Please select appointment date and time.",
      );
      return;
    }

    if (!form.reason.trim()) {
      alert(
        "Please enter the appointment reason.",
      );
      return;
    }

    const data = {
      patientId: form.patientId,
      doctorId: form.doctorId,
      appointmentDate: new Date(
        form.appointmentDate,
      ).toISOString(),
      reason: form.reason.trim(),
      symptoms: form.symptoms.trim(),
      notes: form.notes.trim(),
    };

    if (isEdit) {
      data.diagnosis =
        form.diagnosis.trim();

      data.prescription =
        form.prescription.trim();

      data.status =
        form.status || "Scheduled";
    }

    await onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* Patient / Doctor */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Patient */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Patient
          </label>

          <select
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
            required
          >
            <option value="">
              Select patient
            </option>

            {patients.map((patient) => (
              <option
                key={patient.id}
                value={patient.id}
              >
                {patient.fullName ||
                  patient.name ||
                  `${patient.firstName || ""} ${
                    patient.lastName || ""
                  }`.trim() ||
                  "Unknown Patient"}
              </option>
            ))}
          </select>
        </div>

        {/* Doctor */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Doctor
          </label>

          <select
            name="doctorId"
            value={form.doctorId}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
            required
          >
            <option value="">
              Select doctor
            </option>

            {doctors.map((doctor) => (
              <option
                key={doctor.id}
                value={doctor.id}
              >
                {doctor.fullName ||
                  doctor.name ||
                  `${doctor.firstName || ""} ${
                    doctor.lastName || ""
                  }`.trim() ||
                  "Unknown Doctor"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Date / Status */}
      <div
        className={`grid grid-cols-1 gap-4 ${
          isEdit
            ? "sm:grid-cols-2"
            : "sm:grid-cols-1"
        }`}
      >
        {/* Date */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Appointment Date & Time
          </label>

          <input
            type="datetime-local"
            name="appointmentDate"
            value={form.appointmentDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
            required
          />
        </div>

        {/* Status - Edit only */}
        {isEdit && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              <option value="Scheduled">
                Scheduled
              </option>

              <option value="InProgress">
                In Progress
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Cancelled">
                Cancelled
              </option>
            </select>
          </div>
        )}
      </div>

      {/* Reason */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Reason
        </label>

        <input
          type="text"
          name="reason"
          value={form.reason}
          onChange={handleChange}
          maxLength={500}
          placeholder="Reason for appointment"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
          required
        />
      </div>

      {/* Symptoms */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Symptoms
        </label>

        <textarea
          name="symptoms"
          value={form.symptoms}
          onChange={handleChange}
          maxLength={1000}
          rows={3}
          placeholder="Patient symptoms"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
        />
      </div>

      {/* Edit-only fields */}
      {isEdit && (
        <>
          {/* Diagnosis */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Diagnosis
            </label>

            <textarea
              name="diagnosis"
              value={form.diagnosis}
              onChange={handleChange}
              maxLength={1000}
              rows={3}
              placeholder="Diagnosis"
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Prescription */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Prescription
            </label>

            <textarea
              name="prescription"
              value={form.prescription}
              onChange={handleChange}
              maxLength={1000}
              rows={3}
              placeholder="Prescription"
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </>
      )}

      {/* Notes */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Notes
        </label>

        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          maxLength={1000}
          rows={3}
          placeholder="Additional notes"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Saving..."
            : isEdit
              ? "Update Appointment"
              : "Create Appointment"}
        </button>
      </div>
    </form>
  );
}