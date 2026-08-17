import { useEffect, useState } from "react";

import medicalRecordApi from "../../api/medicalRecordApi";
import { patientApi } from "../../api/patientApi";
import { doctorApi } from "../../api/doctorApi";

function extractArray(response) {
  const result = response?.data;

  if (Array.isArray(result)) {
    return result;
  }

  if (Array.isArray(result?.data)) {
    return result.data;
  }

  if (Array.isArray(result?.items)) {
    return result.items;
  }

  if (Array.isArray(result?.results)) {
    return result.results;
  }

  return [];
}

function getInitialFormData(initialData) {
  if (!initialData) {
    return {
      patientId: "",
      doctorId: "",
      visitDate: "",
      diagnosis: "",
      treatment: "",
      prescription: "",
      notes: "",
    };
  }

  return {
    patientId: initialData.patientId ?? "",
    doctorId: initialData.doctorId ?? "",

    visitDate: initialData.visitDate
      ? new Date(initialData.visitDate)
          .toISOString()
          .slice(0, 10)
      : "",

    diagnosis: initialData.diagnosis ?? "",
    treatment: initialData.treatment ?? "",
    prescription: initialData.prescription ?? "",
    notes: initialData.notes ?? "",
  };
}

export default function MedicalRecordForm({
  initialData = null,
  onSuccess,
  onCancel,
}) {
  const isEdit = Boolean(initialData?.id);

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState(() =>
    getInitialFormData(initialData),
  );

  // =====================================================
  // LOAD PATIENTS AND DOCTORS
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const loadFormData = async () => {
      try {
        setLoadingData(true);
        setError("");

        const [
          patientResponse,
          doctorResponse,
        ] = await Promise.all([
          patientApi.getAll(),
          doctorApi.getAll(),
        ]);

        if (cancelled) {
          return;
        }

        setPatients(extractArray(patientResponse));
        setDoctors(extractArray(doctorResponse));
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Failed to load medical record form data:",
          err,
        );

        setError(
          err?.response?.data?.message ||
            err?.response?.data?.title ||
            "Failed to load patients and doctors.",
        );
      } finally {
        if (!cancelled) {
          setLoadingData(false);
        }
      }
    };

    loadFormData();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // HANDLE CHANGE
  // =====================================================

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

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!formData.patientId) {
      setError("Please select a patient.");
      return;
    }

    if (!formData.doctorId) {
      setError("Please select a doctor.");
      return;
    }

    if (!formData.visitDate) {
      setError("Please select the visit date.");
      return;
    }

    if (!formData.diagnosis.trim()) {
      setError("Please enter the diagnosis.");
      return;
    }

    if (!formData.treatment.trim()) {
      setError("Please enter the treatment.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        patientId: formData.patientId,
        doctorId: formData.doctorId,
        visitDate: formData.visitDate,
        diagnosis: formData.diagnosis.trim(),
        treatment: formData.treatment.trim(),
        prescription: formData.prescription.trim(),
        notes: formData.notes.trim(),
      };

      let response;

      if (isEdit) {
        response = await medicalRecordApi.update(
          initialData.id,
          {
            id: initialData.id,
            ...payload,
          },
        );
      } else {
        response = await medicalRecordApi.create(payload);
      }

      const result = response?.data;

      if (
        result?.success === false ||
        result?.succeeded === false
      ) {
        setError(
          result?.message ||
            result?.errors ||
            "Unable to save medical record.",
        );

        return;
      }

      if (onSuccess) {
        await onSuccess(result);
      }
    } catch (err) {
      console.error(
        "Failed to save medical record:",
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
            : "Unable to save medical record."),
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loadingData) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

          <p className="text-sm font-medium text-slate-600">
            Loading form data...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // FORM
  // =====================================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* ERROR */}

      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {typeof error === "string"
            ? error
            : "Unable to save medical record."}
        </div>
      )}

      {/* PATIENT + DOCTOR */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* PATIENT */}

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Patient
          </label>

          <select
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            disabled={saving}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
          >
            <option value="">
              Select patient
            </option>

            {patients.map((patient) => {
              const fullName =
                `${patient.firstName ?? ""} ${
                  patient.lastName ?? ""
                }`.trim();

              return (
                <option
                  key={patient.id}
                  value={patient.id}
                >
                  {fullName || "Unnamed Patient"}
                </option>
              );
            })}
          </select>
        </div>

        {/* DOCTOR */}

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Doctor
          </label>

          <select
            name="doctorId"
            value={formData.doctorId}
            onChange={handleChange}
            disabled={saving}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
          >
            <option value="">
              Select doctor
            </option>

            {doctors.map((doctor) => {
              const fullName =
                doctor.fullName ||
                `${doctor.firstName ?? ""} ${
                  doctor.lastName ?? ""
                }`.trim();

              return (
                <option
                  key={doctor.id}
                  value={doctor.id}
                >
                  {fullName || "Unnamed Doctor"}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* VISIT DATE */}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Visit Date
        </label>

        <input
          type="date"
          name="visitDate"
          value={formData.visitDate}
          onChange={handleChange}
          disabled={saving}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* DIAGNOSIS */}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Diagnosis
        </label>

        <textarea
          name="diagnosis"
          value={formData.diagnosis}
          onChange={handleChange}
          rows={3}
          disabled={saving}
          placeholder="Enter diagnosis"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* TREATMENT */}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Treatment
        </label>

        <textarea
          name="treatment"
          value={formData.treatment}
          onChange={handleChange}
          rows={3}
          disabled={saving}
          placeholder="Enter treatment"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* PRESCRIPTION */}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Prescription
        </label>

        <textarea
          name="prescription"
          value={formData.prescription}
          onChange={handleChange}
          rows={3}
          disabled={saving}
          placeholder="Enter prescription"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* NOTES */}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
          Notes
        </label>

        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          disabled={saving}
          placeholder="Additional notes"
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:bg-slate-100"
        />
      </div>

      {/* BUTTONS */}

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
              ? "Update Medical Record"
              : "Create Medical Record"}
        </button>
      </div>
    </form>
  );
}