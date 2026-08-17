import { useCallback, useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/ui/StatCard";

import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import RecentPatients from "../../components/dashboard/RecentPatients";
import ActivityFeed from "../../components/dashboard/ActivityFeed";

import RevenueChart from "../../components/charts/RevenueChart";
import AppointmentChart from "../../components/charts/AppointmentChart";

import {
  FiUsers,
  FiUserCheck,
  FiCalendar,
  FiCreditCard,
} from "react-icons/fi";

import { patientApi } from "../../api/patientApi";
import { doctorApi } from "../../api/doctorApi";
import appointmentApi from "../../api/appointmentApi";
import { billingApi } from "../../api/billingApi";

function extractData(response) {
  const data = response?.data;

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  if (Array.isArray(data?.items)) {
    return data.items;
  }

  if (Array.isArray(data?.result)) {
    return data.result;
  }

  return [];
}

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError("");

    const results = await Promise.allSettled([
      patientApi.getAll(),
      doctorApi.getAll(),
      appointmentApi.getAll(),
      billingApi.getAll(),
    ]);

    const [
      patientsResult,
      doctorsResult,
      appointmentsResult,
      billsResult,
    ] = results;

    if (patientsResult.status === "fulfilled") {
      setPatients(extractData(patientsResult.value));
    }

    if (doctorsResult.status === "fulfilled") {
      setDoctors(extractData(doctorsResult.value));
    }

    if (appointmentsResult.status === "fulfilled") {
      setAppointments(extractData(appointmentsResult.value));
    }

    if (billsResult.status === "fulfilled") {
      setBills(extractData(billsResult.value));
    }

    const failedRequests = results.filter(
      (result) => result.status === "rejected",
    );

    if (failedRequests.length === results.length) {
      setError("Unable to load dashboard data.");
    } else if (failedRequests.length > 0) {
      setError("Some dashboard data could not be loaded.");
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (cancelled) {
        return;
      }

      await fetchDashboardData();
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [fetchDashboardData]);

  const dashboardStats = useMemo(() => {
    const now = new Date();

    const todayStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );

    const tomorrowStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
    );

    const monthStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      1,
    );

    const monthEnd = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1,
    );

    const appointmentsToday = appointments.filter(
      (appointment) => {
        if (!appointment.appointmentDate) {
          return false;
        }

        const appointmentDate = new Date(
          appointment.appointmentDate,
        );

        if (Number.isNaN(appointmentDate.getTime())) {
          return false;
        }

        return (
          appointmentDate >= todayStart &&
          appointmentDate < tomorrowStart
        );
      },
    ).length;

    const monthlyRevenue = bills
      .filter((bill) => {
        const dateValue =
          bill.paymentDate ||
          bill.createdAt ||
          bill.updatedAt;

        if (!dateValue) {
          return false;
        }

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
          return false;
        }

        const status = String(
          bill.status ||
            bill.paymentStatus ||
            "",
        ).toLowerCase();

        return (
          date >= monthStart &&
          date < monthEnd &&
          status === "paid"
        );
      })
      .reduce((sum, bill) => {
        return (
          sum +
          Number(
            bill.paidAmount ||
              bill.finalAmount ||
              bill.amount ||
              0,
          )
        );
      }, 0);

    return {
      totalPatients: patients.length,
      totalDoctors: doctors.length,
      appointmentsToday,
      monthlyRevenue,
    };
  }, [
    patients,
    doctors,
    appointments,
    bills,
  ]);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <MainLayout showNotifications={true}>
        <div className="w-full min-w-0">
          <WelcomeBanner />

          <div className="mt-6 sm:mt-8">
            <PageHeader
              title="Hospital Overview"
              subtitle="Monitor your hospital performance in real time."
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-28 w-full animate-pulse rounded-xl bg-gray-200 sm:h-32"
              />
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-white p-5 text-center shadow sm:mt-6 sm:p-8">
            <p className="text-sm text-gray-500 sm:text-base">
              Loading dashboard data...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <MainLayout showNotifications={true}>
      <div className="w-full min-w-0">
        <WelcomeBanner />

        <div className="mt-6 sm:mt-8">
          <PageHeader
            title="Hospital Overview"
            subtitle="Monitor your hospital performance in real time."
          />
        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 break-words rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:mt-6">
            {error}
          </div>
        )}

        {/* =====================================================
            STATISTICS
            ===================================================== */}

        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Patients"
            value={dashboardStats.totalPatients}
            icon={FiUsers}
          />

          <StatCard
            title="Total Doctors"
            value={dashboardStats.totalDoctors}
            icon={FiUserCheck}
          />

          <StatCard
            title="Today's Appointments"
            value={dashboardStats.appointmentsToday}
            icon={FiCalendar}
          />

          <StatCard
            title="Monthly Revenue"
            value={`₹${dashboardStats.monthlyRevenue.toLocaleString(
              "en-IN",
            )}`}
            icon={FiCreditCard}
          />
        </div>

        {/* =====================================================
            CHARTS
            ===================================================== */}

        <div className="mt-5 grid min-w-0 grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-2">
          <div className="min-w-0 overflow-hidden">
            <RevenueChart
  bills={bills}
  appointments={appointments}
/>
          </div>

          <div className="min-w-0 overflow-hidden">
            <AppointmentChart
              appointments={appointments}
            />
          </div>
        </div>

        {/* =====================================================
            RECENT DATA
            ===================================================== */}

        <div className="mt-5 grid min-w-0 grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-2">
          <div className="min-w-0 overflow-hidden">
            <RecentPatients
              patients={patients}
            />
          </div>

          <div className="min-w-0 overflow-hidden">
            <ActivityFeed
              appointments={appointments}
              bills={bills}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}