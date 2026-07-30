import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiChevronDown, FiLogOut } from "react-icons/fi";

import useAuth from "../../hooks/useAuth";

export default function UserProfile() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 rounded-xl bg-white px-4 py-2 shadow-sm transition hover:bg-slate-50"
      >
        <img
          src="https://i.pravatar.cc/40"
          alt="User"
          className="h-10 w-10 rounded-full"
        />

        <div className="text-left">
          <p className="font-semibold">Admin</p>
          <p className="text-xs text-slate-500">
            Administrator
          </p>
        </div>

        <FiChevronDown />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl border bg-white shadow-lg">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-red-600 transition hover:bg-red-50"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}