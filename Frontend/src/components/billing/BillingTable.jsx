import {
  FiCreditCard,
  FiEdit2,
  FiTrash2,
  FiUser,
} from "react-icons/fi";

export default function BillingTable({
  billings = [],
  onEdit,
  onDelete,
}) {
  if (!billings.length) {
    return null;
  }

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
    }

    return parsedDate.toLocaleDateString("en-GB");
  };

  const formatAmount = (amount) => {
    if (
      amount === null ||
      amount === undefined ||
      amount === ""
    ) {
      return "₹0.00";
    }

    const numericAmount = Number(amount);

    if (Number.isNaN(numericAmount)) {
      return "₹0.00";
    }

    return `₹${numericAmount.toFixed(2)}`;
  };

  const getStatusClasses = (status) => {
    const normalizedStatus = String(
      status ?? "",
    )
      .toLowerCase()
      .trim();

    if (normalizedStatus === "paid") {
      return "bg-green-50 text-green-600";
    }

    if (
      normalizedStatus === "pending" ||
      normalizedStatus === "unpaid"
    ) {
      return "bg-yellow-50 text-yellow-600";
    }

    if (
      normalizedStatus === "cancelled" ||
      normalizedStatus === "canceled"
    ) {
      return "bg-red-50 text-red-600";
    }

    if (
      normalizedStatus === "partiallypaid" ||
      normalizedStatus === "partially paid"
    ) {
      return "bg-blue-50 text-blue-600";
    }

    return "bg-slate-100 text-slate-600";
  };

  const getPatientName = (billing) => {
    if (billing.patientName) {
      return billing.patientName;
    }

    if (billing.patient) {
      if (typeof billing.patient === "string") {
        return billing.patient;
      }

      const fullName = [
        billing.patient.firstName,
        billing.patient.lastName,
      ]
        .filter(Boolean)
        .join(" ");

      if (fullName) {
        return fullName;
      }
    }

    if (billing.patientId) {
      return String(billing.patientId);
    }

    return "-";
  };

  const getAppointmentId = (billing) => {
    if (billing.appointmentId) {
      return String(billing.appointmentId);
    }

    if (billing.appointment) {
      if (typeof billing.appointment === "string") {
        return billing.appointment;
      }

      if (billing.appointment.id) {
        return String(billing.appointment.id);
      }
    }

    return "-";
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          {/* Header */}
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Patient
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Appointment
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Consultation Fee
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Amount
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Paid Amount
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Payment Date
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-slate-100">
            {billings.map((billing) => (
              <tr
                key={billing.id}
                className="transition-colors hover:bg-slate-50/70"
              >
                {/* Patient */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <FiUser size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {getPatientName(billing)}
                      </p>

                      {billing.patientId && (
                        <p className="mt-1 text-xs text-slate-400">
                          ID:{" "}
                          {String(
                            billing.patientId,
                          ).slice(0, 8)}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                {/* Appointment */}
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600">
                    <FiCreditCard size={14} />

                    {getAppointmentId(billing)}
                  </span>
                </td>

                {/* Consultation Fee */}
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-700">
                    {formatAmount(
                      billing.consultationFee,
                    )}
                  </p>
                </td>

                {/* Amount */}
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-slate-800">
                    {formatAmount(billing.amount)}
                  </p>
                </td>

                {/* Paid Amount */}
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-green-600">
                    {formatAmount(
                      billing.paidAmount,
                    )}
                  </p>
                </td>

                {/* Payment Date */}
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-600">
                    {formatDate(
                      billing.paymentDate,
                    )}
                  </p>
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-lg px-3 py-1.5 text-xs font-semibold ${getStatusClasses(
                      billing.status,
                    )}`}
                  >
                    {billing.status || "Unknown"}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onEdit?.(billing)
                      }
                      title="Edit billing"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all hover:bg-blue-100"
                    >
                      <FiEdit2 size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onDelete?.(billing.id)
                      }
                      title="Delete billing"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition-all hover:bg-red-100"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}