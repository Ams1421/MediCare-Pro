import { FiBell } from "react-icons/fi";

export default function NotificationButton() {
  return (
    <button
      className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow-md"
      aria-label="Notifications"
    >
      <FiBell size={20} />

      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
    </button>
  );
}