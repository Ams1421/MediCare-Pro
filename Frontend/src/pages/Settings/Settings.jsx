import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBell,
  FiLock,
  FiLogOut,
  FiSave,
  FiUser,
} from "react-icons/fi";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

import useAuth from "../../hooks/useAuth";

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [notifications, setNotifications] = useState({
    appointmentReminders: true,
    billingNotifications: true,
    pharmacyAlerts: true,
    systemNotifications: true,
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedNotifications =
      localStorage.getItem("notificationSettings");

    if (savedNotifications) {
      try {
        setNotifications(JSON.parse(savedNotifications));
      } catch (error) {
        console.error(
          "Unable to load notification settings.",
          error,
        );
      }
    }

    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleProfileChange = (e) => {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;

    setNotifications((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSave = () => {
    localStorage.setItem(
      "notificationSettings",
      JSON.stringify(notifications),
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <MainLayout>
      <PageHeader
        title="Settings"
        subtitle="Manage your account and application preferences."
      />

      <div className="mt-8 space-y-8">
        {/* Profile */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <FiUser size={20} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Profile
              </h2>

              <p className="text-sm text-slate-500">
                Manage your account information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Input
              label="Name"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Enter your name"
            />

            <Input
              label="Email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Enter your email"
              disabled
            />
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Profile changes are currently stored locally. Connect
            this section to a user update API when profile editing is
            implemented in the backend.
          </p>
        </section>

        {/* Notifications */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <FiBell size={20} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Notifications
              </h2>

              <p className="text-sm text-slate-500">
                Choose which notifications you want to receive.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4">
              <div>
                <p className="font-medium text-slate-800">
                  Appointment Reminders
                </p>

                <p className="text-sm text-slate-500">
                  Receive reminders about upcoming appointments.
                </p>
              </div>

              <input
                type="checkbox"
                name="appointmentReminders"
                checked={notifications.appointmentReminders}
                onChange={handleNotificationChange}
                className="h-5 w-5"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4">
              <div>
                <p className="font-medium text-slate-800">
                  Billing Notifications
                </p>

                <p className="text-sm text-slate-500">
                  Receive payment and billing notifications.
                </p>
              </div>

              <input
                type="checkbox"
                name="billingNotifications"
                checked={notifications.billingNotifications}
                onChange={handleNotificationChange}
                className="h-5 w-5"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4">
              <div>
                <p className="font-medium text-slate-800">
                  Pharmacy Alerts
                </p>

                <p className="text-sm text-slate-500">
                  Receive low-stock and inventory alerts.
                </p>
              </div>

              <input
                type="checkbox"
                name="pharmacyAlerts"
                checked={notifications.pharmacyAlerts}
                onChange={handleNotificationChange}
                className="h-5 w-5"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4">
              <div>
                <p className="font-medium text-slate-800">
                  System Notifications
                </p>

                <p className="text-sm text-slate-500">
                  Receive important system notifications.
                </p>
              </div>

              <input
                type="checkbox"
                name="systemNotifications"
                checked={notifications.systemNotifications}
                onChange={handleNotificationChange}
                className="h-5 w-5"
              />
            </label>
          </div>
        </section>

        {/* Security */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FiLock size={20} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Security
              </h2>

              <p className="text-sm text-slate-500">
                Manage your current session.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <p className="font-medium text-slate-800">
              JWT Authentication
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Your account is currently authenticated using JWT.
            </p>
          </div>
        </section>

        {/* Actions */}
        <section className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Save Settings
            </h2>

            <p className="text-sm text-slate-500">
              Save your notification preferences.
            </p>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleSave}>
              <FiSave size={18} className="mr-2" />
              {saved ? "Saved" : "Save Settings"}
            </Button>

            <Button
              type="button"
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700"
            >
              <FiLogOut size={18} className="mr-2" />
              Logout
            </Button>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}