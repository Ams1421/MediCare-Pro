import {
  FiTrendingUp,
  FiUsers,
  FiCalendar,
  FiDollarSign,
} from "react-icons/fi";

export default function KPIInsights({
  revenueGrowth = 0,
  newPatients = 0,
  appointments = 0,
  netRevenue = 0,
}) {
  const insights = [
    {
      title: "Revenue Growth",
      value: `${revenueGrowth}%`,
      icon: <FiTrendingUp size={24} />,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "New Patients",
      value: newPatients,
      icon: <FiUsers size={24} />,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Appointments",
      value: appointments,
      icon: <FiCalendar size={24} />,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Net Revenue",
      value: `₹${Number(netRevenue).toLocaleString("en-IN")}`,
      icon: <FiDollarSign size={24} />,
      color: "bg-violet-100 text-violet-700",
    },
  ];

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {insights.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div
            className={`mb-4 inline-flex rounded-xl p-3 ${item.color}`}
          >
            {item.icon}
          </div>

          <h3 className="text-sm text-slate-500">
            {item.title}
          </h3>

          <p className="mt-2 text-3xl font-bold text-slate-800">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}