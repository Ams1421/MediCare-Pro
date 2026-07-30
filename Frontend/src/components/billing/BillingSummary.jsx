import StatCard from "../ui/StatCard";
import {
  FiCreditCard,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
} from "react-icons/fi";

export default function BillingSummary({ bills }) {
  const totalRevenue = bills
    .filter((bill) => bill.paymentStatus === "Paid")
    .reduce(
      (sum, bill) => sum + Number(bill.finalAmount || 0),
      0,
    );

  const paid = bills.filter(
    (bill) => bill.paymentStatus === "Paid",
  ).length;

  const pending = bills.filter(
    (bill) => bill.paymentStatus === "Pending",
  ).length;

  const failed = bills.filter(
    (bill) => bill.paymentStatus === "Failed",
  ).length;

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Revenue"
        value={`£${totalRevenue.toFixed(2)}`}
        subtitle="Paid invoices"
        trend="+12%"
        icon={<FiCreditCard size={26} />}
        iconBg="bg-blue-600"
      />

      <StatCard
        title="Paid"
        value={paid}
        subtitle="Completed payments"
        trend="+8%"
        icon={<FiCheckCircle size={26} />}
        iconBg="bg-green-600"
      />

      <StatCard
        title="Pending"
        value={pending}
        subtitle="Awaiting payment"
        trend="-2%"
        icon={<FiClock size={26} />}
        iconBg="bg-yellow-500"
      />

      <StatCard
        title="Failed"
        value={failed}
        subtitle="Failed payments"
        trend="+1%"
        icon={<FiAlertCircle size={26} />}
        iconBg="bg-red-600"
      />
    </div>
  );
}