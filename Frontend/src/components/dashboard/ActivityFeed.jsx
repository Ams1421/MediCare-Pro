import { useMemo } from "react";

export default function ActivityFeed({
  appointments = [],
  patients = [],
  bills = [],
}) {
  const activities = useMemo(() => {
    const items = [];

    // Recent appointments
    appointments.slice(0, 5).forEach((appointment) => {
      const status = appointment.status?.toLowerCase();

      if (status === "completed") {
        items.push({
          id: `appointment-${appointment.id}`,
          type: "appointment",
          text: "Appointment completed",
          detail: appointment.patientName || "Patient appointment",
          date: appointment.appointmentDate,
          icon: "✓",
          iconClass: "bg-green-100 text-green-700",
        });
      } else if (status === "scheduled") {
        items.push({
          id: `appointment-${appointment.id}`,
          type: "appointment",
          text: "Appointment scheduled",
          detail: appointment.patientName || "Patient appointment",
          date: appointment.appointmentDate,
          icon: "📅",
          iconClass: "bg-blue-100 text-blue-700",
        });
      } else if (status === "cancelled") {
        items.push({
          id: `appointment-${appointment.id}`,
          type: "appointment",
          text: "Appointment cancelled",
          detail: appointment.patientName || "Patient appointment",
          date: appointment.appointmentDate,
          icon: "×",
          iconClass: "bg-red-100 text-red-700",
        });
      }
    });

    // Recent patients
    patients.slice(0, 5).forEach((patient) => {
      items.push({
        id: `patient-${patient.id}`,
        type: "patient",
        text: "New patient registered",
        detail: `${patient.firstName || ""} ${
          patient.lastName || ""
        }`.trim(),
        date: patient.createdAt || patient.dateCreated,
        icon: "+",
        iconClass: "bg-purple-100 text-purple-700",
      });
    });

    // Recent billing activity
    bills.slice(0, 5).forEach((bill) => {
      const paymentStatus = bill.paymentStatus?.toLowerCase();

      if (paymentStatus === "paid") {
        items.push({
          id: `bill-${bill.id}`,
          type: "billing",
          text: "Invoice paid",
          detail: `£${Number(bill.finalAmount || 0).toFixed(2)}`,
          date: bill.createdAt,
          icon: "£",
          iconClass: "bg-emerald-100 text-emerald-700",
        });
      } else if (paymentStatus === "pending") {
        items.push({
          id: `bill-${bill.id}`,
          type: "billing",
          text: "Invoice pending",
          detail: `£${Number(bill.finalAmount || 0).toFixed(2)}`,
          date: bill.createdAt,
          icon: "!",
          iconClass: "bg-yellow-100 text-yellow-700",
        });
      }
    });

    return items
      .sort((a, b) => {
        const dateA = a.date ? new Date(a.date).getTime() : 0;
        const dateB = b.date ? new Date(b.date).getTime() : 0;

        return dateB - dateA;
      })
      .slice(0, 8);
  }, [appointments, patients, bills]);

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return parsedDate.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">
          Recent Activity
        </h2>

        <span className="text-sm text-slate-500">
          Latest updates
        </span>
      </div>

      {activities.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          No recent activity.
        </p>
      ) : (
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold ${activity.iconClass}`}
              >
                {activity.icon}
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-800">
                  {activity.text}
                </p>

                <p className="truncate text-sm text-slate-500">
                  {activity.detail}
                </p>
              </div>

              <span className="shrink-0 text-xs text-slate-400">
                {formatDate(activity.date)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}