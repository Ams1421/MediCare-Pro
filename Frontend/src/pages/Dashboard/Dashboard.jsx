import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/ui/StatCard";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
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
import { appointmentApi } from "../../api/appointmentApi";
import { billingApi } from "../../api/billingApi";

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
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
        const responseData = patientsResult.value.data;

        setPatients(
          Array.isArray(responseData)
            ? responseData
            : responseData?.data ?? [],
        );
      }

      if (doctorsResult.status === "fulfilled") {
        const responseData = doctorsResult.value.data;

        setDoctors(
          Array.isArray(responseData)
            ? responseData
            : responseData?.data ?? [],
        );
      }

      if (appointmentsResult.status === "fulfilled") {
        const responseData = appointmentsResult.value.data;

        setAppointments(
          Array.isArray(responseData)
            ? responseData
            : responseData?.data ?? [],
        );
      }

      if (billsResult.status === "fulfilled") {
        const responseData = billsResult.value.data;

        setBills(
          Array.isArray(responseData)
            ? responseData
            : responseData?.data ?? [],
        );
      }

      const failedRequests = results.filter(
        (result) => result.status === "rejected",
      );

      if (failedRequests.length === results.length) {
        setError("Unable to load dashboard data.");
      } else if (failedRequests.length > 0) {
        setError(
          "Some dashboard data could not be loaded.",
        );
      }
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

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
        if (!bill.createdAt) {
          return false;
        }

        const createdAt = new Date(bill.createdAt);

        if (Number.isNaN(createdAt.getTime())) {
          return false;
        }

        return (
          createdAt >= monthStart &&
          createdAt < monthEnd &&
          bill.paymentStatus?.toLowerCase() === "paid"
        );
      })
      .reduce(
        (sum, bill) =>
          sum + Number(bill.finalAmount || 0),
        0,
      );

    return {
      totalPatients: patients.length,
      totalDoctors: doctors.length,
      appointmentsToday,
      monthlyRevenue,
    };
  }, [patients, doctors, appointments, bills]);

  if (loading) {
    return (
      <MainLayout>
        <DashboardHeader />

        <WelcomeBanner />

        <div className="mt-8">
          <PageHeader
            title="Hospital Overview"
            subtitle="Monitor your hospital performance in real time."
          />
        </div>

        <div className="mt-10 flex justify-center">
          <p className="text-slate-500">
            Loading dashboard...
          </p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <DashboardHeader />

      <WelcomeBanner />

      <div className="mt-8">
        <PageHeader
          title="Hospital Overview"
          subtitle="Monitor your hospital performance in real time."
        />
      </div>

      {error && (
        <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Patients"
          value={dashboardStats.totalPatients.toLocaleString(
            "en-GB",
          )}
          subtitle="Registered patients"
          trend=""
          icon={<FiUsers size={26} />}
          iconBg="bg-blue-600"
        />

        <StatCard
          title="Doctors"
          value={dashboardStats.totalDoctors.toLocaleString(
            "en-GB",
          )}
          subtitle="Registered doctors"
          trend=""
          icon={<FiUserCheck size={26} />}
          iconBg="bg-emerald-600"
        />

        <StatCard
          title="Appointments"
          value={dashboardStats.appointmentsToday.toLocaleString(
            "en-GB",
          )}
          subtitle="Scheduled today"
          trend=""
          icon={<FiCalendar size={26} />}
          iconBg="bg-orange-500"
        />

        <StatCard
          title="Revenue"
          value={`£${dashboardStats.monthlyRevenue.toLocaleString(
            "en-GB",
            {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            },
          )}`}
          subtitle="Paid this month"
          trend=""
          icon={<FiCreditCard size={26} />}
          iconBg="bg-violet-600"
        />
      </div>

      {/* Charts */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart bills={bills} />
        </div>

        <div>
          <AppointmentChart
            appointments={appointments}
          />
        </div>
      </div>

      {/* Recent Information */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentPatients patients={patients} />

        <ActivityFeed
          appointments={appointments}
          patients={patients}
          bills={bills}
        />
      </div>
    </MainLayout>
  );
}