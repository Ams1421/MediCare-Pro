import StatCard from "../ui/StatCard";
import {
  FiPackage,
  FiArchive,
  FiAlertTriangle,
  FiXCircle,
} from "react-icons/fi";

export default function InventorySummary({ medicines }) {
  const totalMedicines = medicines.length;

  const totalStock = medicines.reduce(
    (sum, medicine) => sum + Number(medicine.quantityInStock),
    0
  );

  const lowStock = medicines.filter(
    (medicine) =>
      medicine.quantityInStock > 0 &&
      medicine.quantityInStock <= 20
  ).length;

  const outOfStock = medicines.filter(
    (medicine) => medicine.quantityInStock === 0
  ).length;

  return (
    <div className="grid gap-6 mt-8 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Medicines"
        value={totalMedicines}
        subtitle="Available medicines"
        trend="+3%"
        icon={<FiPackage size={26} />}
        iconBg="bg-blue-600"
      />

      <StatCard
        title="Total Stock"
        value={totalStock}
        subtitle="Units in inventory"
        trend="+5%"
        icon={<FiArchive size={26} />}
        iconBg="bg-emerald-600"
      />

      <StatCard
        title="Low Stock"
        value={lowStock}
        subtitle="Needs restocking"
        trend="-2%"
        icon={<FiAlertTriangle size={26} />}
        iconBg="bg-yellow-500"
      />

      <StatCard
        title="Out of Stock"
        value={outOfStock}
        subtitle="Unavailable items"
        trend="+1%"
        icon={<FiXCircle size={26} />}
        iconBg="bg-red-600"
      />
    </div>
  );
}