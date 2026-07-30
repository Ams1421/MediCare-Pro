import { useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";

import ReportsSummary from "../../components/reports/ReportsSummary";
import RevenueAnalytics from "../../components/reports/RevenueAnalytics";
import KPIInsights from "../../components/reports/KPIInsights";
import DepartmentPerformance from "../../components/reports/DepartmentPerformance";
import TopDoctors from "../../components/reports/TopDoctors";
import ReportsToolbar from "../../components/reports/ReportsToolbar";
import ReportsTable from "../../components/reports/ReportsTable";
import PatientAnalytics from "../../components/reports/PatientAnalytics";
import AppointmentAnalytics from "../../components/reports/AppointmentAnalytics";

export default function Reports() {
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("All");

  const [reports, setReports] = useState([
    {
      id: "RPT001",
      title: "Monthly Revenue",
      author: "Admin",
      date: "01/08/2026",
      status: "Completed",
    },
    {
      id: "RPT002",
      title: "Patient Analytics",
      author: "Reception",
      date: "05/08/2026",
      status: "Completed",
    },
    {
      id: "RPT003",
      title: "Appointment Summary",
      author: "Manager",
      date: "09/08/2026",
      status: "Completed",
    },
  ]);

  const filteredReports = useMemo(() => {
    const query = search.toLowerCase();

    return reports.filter(
      (report) =>
        report.title.toLowerCase().includes(query) ||
        report.author.toLowerCase().includes(query),
    );
  }, [reports, search]);

  return (
    <MainLayout>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Monitor hospital performance with detailed insights."
      />

      <ReportsSummary />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RevenueAnalytics />
        <PatientAnalytics />
      </div>

      <div className="mt-6">
        <AppointmentAnalytics />
      </div>

      <ReportsToolbar
        search={search}
        setSearch={setSearch}
        period={period}
        setPeriod={setPeriod}
      />

      <div className="mt-8">
        <ReportsTable reports={filteredReports} />
      </div>

      <KPIInsights />

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DepartmentPerformance />

        <TopDoctors />
      </div>
    </MainLayout>
  );
}
