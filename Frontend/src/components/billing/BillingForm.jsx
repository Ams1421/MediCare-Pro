import { useEffect, useState } from "react";

import billingApi from "../../api/billingApi";
import appointmentApi from "../../api/appointmentApi";

export default function BillingForm({
  initialData = null,
  onSuccess,
  onCancel,
}) {
  const isEditMode = Boolean(initialData?.id);

  const getInitialFormData = () => ({
    appointmentId:
      initialData?.appointmentId ?? "",

    amount:
      initialData?.amount ??
      initialData?.consultationFee ??
      "",

    paidAmount:
      initialData?.paidAmount ?? "",
  });

  const [formData, setFormData] =
    useState(getInitialFormData);

  const [appointments, setAppointments] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [loadingAppointments, setLoadingAppointments] =
    useState(true);

  const [error, setError] = useState("");

  // =====================================================
  // Load Appointments
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const loadAppointments = async () => {
      try {
        setLoadingAppointments(true);
        setError("");

        const response =
          await appointmentApi.getAll();

        if (cancelled) {
          return;
        }

        const result = response?.data;

        let appointmentData = [];

        if (Array.isArray(result)) {
          appointmentData = result;
        } else if (
          Array.isArray(result?.data)
        ) {
          appointmentData = result.data;
        } else if (
          Array.isArray(result?.data?.items)
        ) {
          appointmentData =
            result.data.items;
        } else if (
          Array.isArray(result?.data?.results)
        ) {
          appointmentData =
            result.data.results;
        } else if (
          Array.isArray(result?.items)
        ) {
          appointmentData = result.items;
        } else if (
          Array.isArray(result?.results)
        ) {
          appointmentData =
            result.results;
        } else {
          console.warn(
            "Unexpected appointments API response:",
            result,
          );
        }

        setAppointments(appointmentData);
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Failed to load appointments:",
          err,
        );

        setAppointments([]);

        setError(
          err.response?.data?.message ||
            err.response?.data?.title ||
            "Failed to load appointments.",
        );
      } finally {
        if (!cancelled) {
          setLoadingAppointments(false);
        }
      }
    };

    loadAppointments();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // Input Change
  // =====================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // Submit
  // =====================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!formData.appointmentId) {
      setError(
        "Please select an appointment.",
      );
      return;
    }

    if (
      formData.amount === "" ||
      Number(formData.amount) < 0
    ) {
      setError(
        "Please enter a valid amount.",
      );
      return;
    }

    if (
      formData.paidAmount === "" ||
      Number(formData.paidAmount) < 0
    ) {
      setError(
        "Please enter a valid paid amount.",
      );
      return;
    }

    if (
      Number(formData.paidAmount) >
      Number(formData.amount)
    ) {
      setError(
        "Paid amount cannot be greater than the total amount.",
      );
      return;
    }

    try {
      setLoading(true);

      const payload = {
        appointmentId:
          formData.appointmentId,

        amount: Number(formData.amount),

        paidAmount:
          Number(formData.paidAmount),
      };

      let response;

      if (isEditMode) {
        response = await billingApi.update(
          initialData.id,
          payload,
        );
      } else {
        response =
          await billingApi.create(payload);
      }

      const result = response?.data;

      if (result?.success === false) {
        setError(
          result.message ||
            "Unable to save billing record.",
        );

        return;
      }

      if (onSuccess) {
        await onSuccess(result);
      }
    } catch (err) {
      console.error(
        "Failed to save billing record:",
        err,
      );

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Unable to save billing record.",
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // Appointment Label
  // =====================================================

  const getAppointmentLabel = (
    appointment,
  ) => {
    const patientName =
      appointment.patientName ||
      appointment.patient?.fullName ||
      [
        appointment.patient?.firstName,
        appointment.patient?.lastName,
      ]
        .filter(Boolean)
        .join(" ");

    const doctorName =
      appointment.doctorName ||
      appointment.doctor?.fullName ||
      [
        appointment.doctor?.firstName,
        appointment.doctor?.lastName,
      ]
        .filter(Boolean)
        .join(" ");

    const appointmentDate =
      appointment.appointmentDate ||
      appointment.date;

    const date = appointmentDate
      ? new Date(
          appointmentDate,
        ).toLocaleDateString("en-GB")
      : "";

    const parts = [
      patientName,
      doctorName,
      date,
    ].filter(Boolean);

    if (parts.length > 0) {
      return parts.join(" • ");
    }

    return `Appointment ${String(
      appointment.id,
    ).slice(0, 8)}`;
  };

  // =====================================================
  // Billing Summary
  // =====================================================

  const amount =
    Number(formData.amount) || 0;

  const paidAmount =
    Number(formData.paidAmount) || 0;

  const remainingAmount = Math.max(
    amount - paidAmount,
    0,
  );

  const status =
    amount > 0 &&
    paidAmount >= amount
      ? "Paid"
      : "Pending";

  // =====================================================
  // Render
  // =====================================================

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

      {/* Appointment */}
      <div>
        <label
          htmlFor="appointmentId"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
        >
          Appointment
        </label>

        <select
          id="appointmentId"
          name="appointmentId"
          value={formData.appointmentId}
          onChange={handleChange}
          disabled={
            loading ||
            loadingAppointments ||
            isEditMode
          }
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-700 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50"
        >
          <option value="">
            {loadingAppointments
              ? "Loading appointments..."
              : "Select appointment"}
          </option>

          {appointments.map(
            (appointment) => (
              <option
                key={appointment.id}
                value={appointment.id}
              >
                {getAppointmentLabel(
                  appointment,
                )}
              </option>
            ),
          )}
        </select>

        {isEditMode && (
          <p className="mt-2 text-xs text-slate-400">
            Appointment cannot be changed
            while editing a billing record.
          </p>
        )}
      </div>

      {/* Amount + Paid Amount */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Amount */}
        <div>
          <label
            htmlFor="amount"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Amount
          </label>

          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
              ₹
            </span>

            <input
              id="amount"
              name="amount"
              type="number"
              min="0"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter total amount"
              disabled={loading}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-9 pr-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50"
            />
          </div>
        </div>

        {/* Paid Amount */}
        <div>
          <label
            htmlFor="paidAmount"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Paid Amount
          </label>

          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
              ₹
            </span>

            <input
              id="paidAmount"
              name="paidAmount"
              type="number"
              min="0"
              step="0.01"
              value={formData.paidAmount}
              onChange={handleChange}
              placeholder="Enter paid amount"
              disabled={loading}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-9 pr-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50"
            />
          </div>
        </div>
      </div>

      {/* Billing Summary */}
      <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
        <h3 className="mb-4 text-sm font-semibold text-slate-700">
          Billing Summary
        </h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">
              Total Amount
            </span>

            <span className="text-sm font-semibold text-slate-800">
              ₹{amount.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">
              Paid Amount
            </span>

            <span className="text-sm font-semibold text-green-600">
              ₹{paidAmount.toFixed(2)}
            </span>
          </div>

          <div className="border-t border-slate-200 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">
                Remaining
              </span>

              <span className="text-sm font-bold text-slate-800">
                ₹{remainingAmount.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">
              Status
            </span>

            <span
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                status === "Paid"
                  ? "bg-green-50 text-green-600"
                  : "bg-yellow-50 text-yellow-600"
              }`}
            >
              {status}
            </span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={
            loading ||
            loadingAppointments
          }
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? isEditMode
              ? "Updating..."
              : "Creating..."
            : isEditMode
              ? "Update Billing"
              : "Create Billing"}
        </button>
      </div>
    </form>
  );
}