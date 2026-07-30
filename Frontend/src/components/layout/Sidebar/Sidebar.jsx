import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  CreditCard,
  Pill,
  FileText,
  Settings,
} from "lucide-react";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Patients", icon: Users, path: "/patients" },
  { name: "Doctors", icon: Stethoscope, path: "/doctors" },
  {
    name: "Appointments",
    icon: CalendarDays,
    path: "/appointments",
  },
  {
    name: "Billing",
    icon: CreditCard,
    path: "/billing",
  },
  {
    name: "Pharmacy",
    icon: Pill,
    path: "/pharmacy",
  },
  {
    name: "Reports",
    icon: FileText,
    path: "/reports",
  },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
      {/* Logo */}

      <div className="h-20 flex items-center px-8 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
          M
        </div>

        <div className="ml-3">
          <h2 className="font-bold text-slate-800">MediCare</h2>

          <p className="text-xs text-slate-400">Hospital System</p>
        </div>
      </div>

      {/* Menu */}

      <nav className="flex-1 overflow-y-auto p-5 space-y-2">
        {menu.map((item, index) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
                }`
              }
            >
              <Icon size={20} />

              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
