import { FiBell } from "react-icons/fi";

export default function NotificationButton() {
  return (
    <button className="relative rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition">
      <FiBell size={20} />

      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
    </button>
  );
}