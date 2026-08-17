import StatCard from "../ui/StatCard";
import {
  FiUsers,
  FiCalendar,
  FiCreditCard,
  FiClock,
} from "react-icons/fi";

export default function ReportsSummary({
  totalPatients = 0,
  totalAppointments = 0,
  totalRevenue = 0,
  pendingAmount = 0,
}) {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Total Patients"
        value={totalPatients}
        subtitle="Registered patients"
        icon={<FiUsers size={26} />}
        iconBg="bg-blue-600"
      />

      <StatCard
        title="Appointments"
        value={totalAppointments}
        subtitle="Total appointments"
        icon={<FiCalendar size={26} />}
        iconBg="bg-emerald-600"
      />

      <StatCard
        title="Total Revenue"
        value={`₹${Number(totalRevenue).toLocaleString("en-IN")}`}
        subtitle="Amount received"
        icon={<FiCreditCard size={26} />}
        iconBg="bg-violet-600"
      />

      <StatCard
        title="Pending Amount"
        value={`₹${Number(pendingAmount).toLocaleString("en-IN")}`}
        subtitle="Payment pending"
        icon={<FiClock size={26} />}
        iconBg="bg-orange-500"
      />

    </div>
  );
}