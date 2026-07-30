import StatCard from "../ui/StatCard";
import {
  FiUsers,
  FiCalendar,
  FiCreditCard,
  FiTrendingUp,
} from "react-icons/fi";

export default function ReportsSummary() {
  return (
    <div className="grid gap-6 mt-8 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Total Patients"
        value="1,250"
        subtitle="Registered"
        trend="+12%"
        icon={<FiUsers size={26} />}
        iconBg="bg-blue-600"
      />

      <StatCard
        title="Appointments"
        value="412"
        subtitle="This Month"
        trend="+8%"
        icon={<FiCalendar size={26} />}
        iconBg="bg-emerald-600"
      />

      <StatCard
        title="Revenue"
        value="£92,000"
        subtitle="Monthly"
        trend="+10%"
        icon={<FiCreditCard size={26} />}
        iconBg="bg-violet-600"
      />

      <StatCard
        title="Growth"
        value="18%"
        subtitle="Compared to last month"
        trend="+3%"
        icon={<FiTrendingUp size={26} />}
        iconBg="bg-orange-500"
      />

    </div>
  );
}