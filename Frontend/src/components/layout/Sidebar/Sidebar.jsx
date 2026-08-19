import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  CreditCard,
  Building2,
  Pill,
  FileText,
  Settings,
  Menu,
  X,
} from "lucide-react";

import UserProfile from "../../dashboard/UserProfile";
import logo from "../../../assets/logo/logo.png";

const menu = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    name: "Patients",
    icon: Users,
    path: "/patients",
  },
  {
    name: "Doctors",
    icon: Stethoscope,
    path: "/doctors",
  },
  {
    name: "Appointments",
    icon: CalendarDays,
    path: "/appointments",
  },
  {
    name: "Medical Records",
    icon: FileText,
    path: "/medical-records",
  },
  {
    name: "Billing",
    icon: CreditCard,
    path: "/billing",
  },
  {
    name: "Departments",
    icon: Building2,
    path: "/departments",
  },
  {
    name: "Medicines",
    icon: Pill,
    path: "/medicines",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const closeMobileSidebar = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* =====================================================
          MOBILE HEADER
          ===================================================== */}

      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm md:hidden">
        {/* Logo */}

        <div className="flex min-w-0 items-center">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
            <img
              src={logo}
              alt="MediCare Pro Logo"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="ml-2.5 min-w-0">
            <h2 className="truncate text-sm font-bold leading-tight text-slate-800">
              MediCare Pro
            </h2>

            <p className="truncate text-[9px] font-medium tracking-wide text-slate-400">
              HOSPITAL MANAGEMENT SYSTEM
            </p>
          </div>
        </div>

        {/* Menu Button */}

        <button
          type="button"
          onClick={() =>
            setIsMobileOpen((prev) => !prev)
          }
          aria-label={
            isMobileOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={isMobileOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
        >
          {isMobileOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>
      </div>

      {/* =====================================================
          MOBILE OVERLAY
          ===================================================== */}

      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileSidebar}
          className="fixed inset-0 z-40 bg-slate-900/40 md:hidden"
        />
      )}

      {/* =====================================================
          SIDEBAR
          ===================================================== */}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 ease-in-out md:translate-x-0 md:shadow-none ${
          isMobileOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* ===================================================
            LOGO
            =================================================== */}

        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex min-w-0 items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
              <img
                src={logo}
                alt="MediCare Pro Logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="ml-3 min-w-0">
              <h2 className="text-sm font-bold leading-tight text-slate-800">
                MediCare Pro
              </h2>

              <p className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400">
                HOSPITAL MANAGEMENT SYSTEM
              </p>
            </div>
          </div>

          {/* Mobile Close */}

          <button
            type="button"
            onClick={closeMobileSidebar}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 md:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* ===================================================
            MENU
            =================================================== */}

        <nav className="flex-1 space-y-2 overflow-y-auto p-5">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMobileSidebar}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                <Icon
                  size={20}
                  className="shrink-0"
                />

                <span className="truncate font-medium">
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* ===================================================
            USER PROFILE
            =================================================== */}

        <div className="shrink-0 p-5 pt-0">
          <UserProfile />
        </div>
      </aside>
    </>
  );
}