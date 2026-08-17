import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiChevronDown,
  FiLogOut,
} from "react-icons/fi";

import useAuth from "../../hooks/useAuth";

export default function UserProfile() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = () => {
    setOpen(false);

    logout();

    navigate("/login");
  };

  return (
    <div className="relative mt-auto border-t border-slate-100 pt-4">
      {/* =====================================================
          PROFILE BUTTON
          ===================================================== */}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex w-full items-center gap-3 rounded-xl bg-white px-3 py-3 shadow-sm transition-all hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-50"
      >
        {/* Avatar */}
        <img
          src="https://i.pravatar.cc/40"
          alt="Admin profile"
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />

        {/* User Information */}
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate font-semibold text-slate-800">
            Admin
          </p>

          <p className="truncate text-xs text-slate-500">
            Administrator
          </p>
        </div>

        {/* Arrow */}
        <FiChevronDown
          size={18}
          className={`shrink-0 text-slate-500 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* =====================================================
          DROPDOWN
          ===================================================== */}

      {open && (
        <div
          role="menu"
          className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus:bg-red-50 focus:outline-none"
          >
            <FiLogOut
              size={17}
              className="shrink-0"
            />

            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}