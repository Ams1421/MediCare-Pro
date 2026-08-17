import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";

import ReportsSummary from "../../components/reports/ReportsSummary";
import RevenueAnalytics from "../../components/reports/RevenueAnalytics";
import PatientAnalytics from "../../components/reports/PatientAnalytics";
import AppointmentAnalytics from "../../components/reports/AppointmentAnalytics";
import ReportsToolbar from "../../components/reports/ReportsToolbar";
import KPIInsights from "../../components/reports/KPIInsights";
import DepartmentPerformance from "../../components/reports/DepartmentPerformance";
import TopDoctors from "../../components/reports/TopDoctors";

export default function Reports() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [billings, setBillings] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);

  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = "https://localhost:7251/api";

  // ============================================================
  // GET AUTH TOKEN
  // ============================================================

  const getToken = () => {
    return (
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken") ||
      localStorage.getItem("authToken") ||
      sessionStorage.getItem("token") ||
      ""
    );
  };

  // ============================================================
  // FETCH DATA
  // ============================================================

  useEffect(() => {
    const fetchReportsData = async () => {
      try {
        setLoading(true);
        setError("");

        const token = getToken();

        if (!token) {
          throw new Error(
            "Authentication token not found. Please login again."
          );
        }

        const headers = {
          Accept: "*/*",
          Authorization: `Bearer ${token}`,
        };

        const fetchData = async (endpoint) => {
          const response = await fetch(
            `${API_URL}/${endpoint}`,
            {
              method: "GET",
              headers,
            }
          );

          if (!response.ok) {
            throw new Error(
              `${endpoint} request failed: ${response.status}`
            );
          }

          const result = await response.json();

          return result?.data ?? result ?? [];
        };

        const [
          patientsData,
          doctorsData,
          departmentsData,
          appointmentsData,
          billingsData,
          medicalRecordsData,
        ] = await Promise.all([
          fetchData("Patient"),
          fetchData("Doctor"),
          fetchData("Department"),
          fetchData("Appointment"),
          fetchData("Billing"),
          fetchData("MedicalRecord"),
        ]);

        setPatients(
          Array.isArray(patientsData) ? patientsData : []
        );

        setDoctors(
          Array.isArray(doctorsData) ? doctorsData : []
        );

        setDepartments(
          Array.isArray(departmentsData)
            ? departmentsData
            : []
        );

        setAppointments(
          Array.isArray(appointmentsData)
            ? appointmentsData
            : []
        );

        setBillings(
          Array.isArray(billingsData) ? billingsData : []
        );

        setMedicalRecords(
          Array.isArray(medicalRecordsData)
            ? medicalRecordsData
            : []
        );
      } catch (err) {
        console.error("Reports API Error:", err);
        setError(
          err.message || "Failed to load report data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReportsData();
  }, []);

  // ============================================================
  // DATE HELPERS
  // ============================================================

  const getDate = (value) => {
    if (!value) return null;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return null;
    }

    return date;
  };

  const isWithinPeriod = (dateValue) => {
    const date = getDate(dateValue);

    if (!date) return false;

    if (period === "All") {
      return true;
    }

    const now = new Date();

    if (period === "Today") {
      return (
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth() &&
        date.getDate() === now.getDate()
      );
    }

    if (period === "Last 7 Days") {
      const start = new Date(now);
      start.setDate(now.getDate() - 7);

      return date >= start && date <= now;
    }

    if (period === "Last 30 Days") {
      const start = new Date(now);
      start.setDate(now.getDate() - 30);

      return date >= start && date <= now;
    }

    if (period === "This Year") {
      return (
        date.getFullYear() === now.getFullYear()
      );
    }

    return true;
  };

  // ============================================================
  // FILTERED DATA
  // ============================================================

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) =>
      isWithinPeriod(
        patient.createdAt ||
          patient.registrationDate ||
          patient.dateCreated
      )
    );
  }, [patients, period]);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) =>
      isWithinPeriod(
        appointment.appointmentDate ||
          appointment.date
      )
    );
  }, [appointments, period]);

  const filteredBillings = useMemo(() => {
    return billings.filter((billing) =>
      isWithinPeriod(
        billing.paymentDate ||
          billing.createdAt ||
          billing.date
      )
    );
  }, [billings, period]);

  // ============================================================
  // BASIC COUNTS
  // ============================================================

  const totalPatients = patients.length;

  const totalAppointments =
    filteredAppointments.length;

  const totalRevenue = filteredBillings.reduce(
    (total, billing) => {
      return (
        total +
        Number(
          billing.paidAmount ??
            billing.amount ??
            0
        )
      );
    },
    0
  );

  // ============================================================
  // REVENUE GROWTH
  // ============================================================

  const revenueGrowth = useMemo(() => {
    if (billings.length === 0) {
      return 0;
    }

    const now = new Date();

    const currentMonthRevenue = billings
      .filter((billing) => {
        const date = getDate(
          billing.paymentDate ||
            billing.createdAt ||
            billing.date
        );

        if (!date) return false;

        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() ===
            now.getFullYear()
        );
      })
      .reduce(
        (sum, billing) =>
          sum +
          Number(
            billing.paidAmount ??
              billing.amount ??
              0
          ),
        0
      );

    const previousMonth = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1
    );

    const previousMonthRevenue = billings
      .filter((billing) => {
        const date = getDate(
          billing.paymentDate ||
            billing.createdAt ||
            billing.date
        );

        if (!date) return false;

        return (
          date.getMonth() ===
            previousMonth.getMonth() &&
          date.getFullYear() ===
            previousMonth.getFullYear()
        );
      })
      .reduce(
        (sum, billing) =>
          sum +
          Number(
            billing.paidAmount ??
              billing.amount ??
              0
          ),
        0
      );

    if (previousMonthRevenue === 0) {
      return currentMonthRevenue > 0 ? 100 : 0;
    }

    return Math.round(
      ((currentMonthRevenue -
        previousMonthRevenue) /
        previousMonthRevenue) *
        100
    );
  }, [billings]);

  // ============================================================
  // PATIENT MONTHLY ANALYTICS
  // ============================================================

  const patientMonthlyData = useMemo(() => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const result = months.map((month) => ({
      month,
      patients: 0,
    }));

    patients.forEach((patient) => {
      const date = getDate(
        patient.createdAt ||
          patient.registrationDate ||
          patient.dateCreated
      );

      if (!date) return;

      const monthIndex = date.getMonth();

      result[monthIndex].patients += 1;
    });

    return result;
  }, [patients]);

  // ============================================================
  // REVENUE MONTHLY ANALYTICS
  // ============================================================

  const revenueMonthlyData = useMemo(() => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const result = months.map((month) => ({
      month,
      revenue: 0,
    }));

    billings.forEach((billing) => {
      const date = getDate(
        billing.paymentDate ||
          billing.createdAt ||
          billing.date
      );

      if (!date) return;

      const monthIndex = date.getMonth();

      result[monthIndex].revenue += Number(
        billing.paidAmount ??
          billing.amount ??
          0
      );
    });

    return result;
  }, [billings]);

  // ============================================================
  // DEPARTMENT PERFORMANCE
  // ============================================================

  const departmentPerformance = useMemo(() => {
    return departments.map((department) => {
      const departmentId =
        department.id || department.departmentId;

      const departmentAppointments =
        appointments.filter(
          (appointment) =>
            appointment.departmentId ===
            departmentId
        );

      const departmentPatients = new Set(
        departmentAppointments
          .map(
            (appointment) =>
              appointment.patientId
          )
          .filter(Boolean)
      );

      const departmentBillingIds =
        new Set(
          departmentAppointments
            .map(
              (appointment) =>
                appointment.id
            )
            .filter(Boolean)
        );

      const departmentRevenue =
        billings
          .filter((billing) =>
            departmentBillingIds.has(
              billing.appointmentId
            )
          )
          .reduce(
            (sum, billing) =>
              sum +
              Number(
                billing.paidAmount ??
                  billing.amount ??
                  0
              ),
            0
          );

      return {
        id: departmentId,
        name:
          department.name ||
          department.departmentName ||
          "Unknown Department",
        patients: departmentPatients.size,
        appointments:
          departmentAppointments.length,
        revenue: departmentRevenue,
      };
    });
  }, [
    departments,
    appointments,
    billings,
  ]);

  // ============================================================
  // TOP DOCTORS
  // ============================================================

  const topDoctors = useMemo(() => {
    const doctorStats = doctors.map((doctor) => {
      const doctorId =
        doctor.id || doctor.doctorId;

      const doctorAppointments =
        appointments.filter(
          (appointment) =>
            appointment.doctorId === doctorId
        );

      return {
        id: doctorId,
        name:
          doctor.name ||
          doctor.doctorName ||
          [
            doctor.firstName,
            doctor.lastName,
          ]
            .filter(Boolean)
            .join(" ") ||
          "Unknown Doctor",
        appointments:
          doctorAppointments.length,
        status:
          doctor.status ||
          "Active",
      };
    });

    return doctorStats
      .sort(
        (a, b) =>
          b.appointments -
          a.appointments
      )
      .slice(0, 5);
  }, [doctors, appointments]);

  // ============================================================
  // REPORT TABLE DATA
  // ============================================================

  const reports = useMemo(() => {
    const result = [];

    result.push({
      id: "RPT-PATIENTS",
      title: "Patient Analytics",
      author: "System",
      date: new Date().toLocaleDateString(
        "en-IN"
      ),
      status: "Completed",
    });

    result.push({
      id: "RPT-APPOINTMENTS",
      title: "Appointment Summary",
      author: "System",
      date: new Date().toLocaleDateString(
        "en-IN"
      ),
      status: "Completed",
    });

    result.push({
      id: "RPT-REVENUE",
      title: "Revenue Analytics",
      author: "System",
      date: new Date().toLocaleDateString(
        "en-IN"
      ),
      status: "Completed",
    });

    result.push({
      id: "RPT-DEPARTMENTS",
      title: "Department Performance",
      author: "System",
      date: new Date().toLocaleDateString(
        "en-IN"
      ),
      status: "Completed",
    });

    result.push({
      id: "RPT-DOCTORS",
      title: "Top Doctors",
      author: "System",
      date: new Date().toLocaleDateString(
        "en-IN"
      ),
      status: "Completed",
    });

    if (medicalRecords.length > 0) {
      result.push({
        id: "RPT-MEDICAL",
        title: "Medical Records Summary",
        author: "System",
        date: new Date().toLocaleDateString(
          "en-IN"
        ),
        status: "Completed",
      });
    }

    return result;
  }, [medicalRecords.length]);

  // ============================================================
  // SEARCH REPORTS
  // ============================================================

  const filteredReports = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    if (!query) {
      return reports;
    }

    return reports.filter((report) => {
      return (
        report.id
          .toLowerCase()
          .includes(query) ||
        report.title
          .toLowerCase()
          .includes(query) ||
        report.author
          .toLowerCase()
          .includes(query) ||
        report.status
          .toLowerCase()
          .includes(query)
      );
    });
  }, [reports, search]);

  // ============================================================
  // EXPORT CSV
  // ============================================================

  const handleExportCSV = () => {
    const rows = [
      [
        "Report ID",
        "Report",
        "Generated By",
        "Date",
        "Status",
      ],
      ...filteredReports.map((report) => [
        report.id,
        report.title,
        report.author,
        report.date,
        report.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(
              /"/g,
              '""'
            )}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      "medicare-report.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ============================================================
  // EXPORT PDF
  // ============================================================

  const handleExportPDF = () => {
    window.print();
  };

  // ============================================================
  // LOADING
  // ============================================================

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Reports & Analytics"
          subtitle="Monitor hospital performance with detailed insights."
        />

        <div className="mt-10 flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-12">
          <div className="text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600" />

            <p className="text-sm text-slate-500">
              Loading hospital reports...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // ============================================================
  // ERROR
  // ============================================================

  if (error) {
    return (
      <MainLayout>
        <PageHeader
          title="Reports & Analytics"
          subtitle="Monitor hospital performance with detailed insights."
        />

        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6">
          <h2 className="font-semibold text-red-700">
            Unable to load reports
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>

          <p className="mt-4 text-sm text-red-500">
            Please check your login session and
            backend API.
          </p>
        </div>
      </MainLayout>
    );
  }

  // ============================================================
  // FINAL PAGE
  // ============================================================

  return (
    <MainLayout>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Monitor hospital performance with detailed insights."
      />

      {/* ======================================================
          SUMMARY
      ====================================================== */}

      <ReportsSummary
        totalPatients={totalPatients}
        totalAppointments={totalAppointments}
        totalRevenue={totalRevenue}
        revenueGrowth={revenueGrowth}
      />

      {/* ======================================================
          ANALYTICS
      ====================================================== */}

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RevenueAnalytics
          data={revenueMonthlyData}
        />

        <PatientAnalytics patients={patients} />
      </div>

      {/* ======================================================
          APPOINTMENT ANALYTICS
      ====================================================== */}

      <div className="mt-6">
        <AppointmentAnalytics
          appointments={filteredAppointments}
        />
      </div>

      {/* ======================================================
          TOOLBAR
      ====================================================== */}

      <ReportsToolbar
        search={search}
        setSearch={setSearch}
        period={period}
        setPeriod={setPeriod}
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
      />

      {/* ======================================================
          REPORT TABLE
      ====================================================== */}

      

      {/* ======================================================
          KPI
      ====================================================== */}

      <KPIInsights
        revenueGrowth={revenueGrowth}
        newPatients={
          filteredPatients.length
        }
        appointments={
          filteredAppointments.length
        }
        netRevenue={totalRevenue}
      />

      {/* ======================================================
          DEPARTMENT + DOCTOR
      ====================================================== */}

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DepartmentPerformance
          departments={
            departmentPerformance
          }
        />

        <TopDoctors
          doctors={topDoctors}
        />
      </div>
    </MainLayout>
  );
}