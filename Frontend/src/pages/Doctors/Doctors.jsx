import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import Pagination from "../../components/common/Pagination";

import DoctorToolbar from "../../components/doctors/DoctorToolbar";
import DoctorTable from "../../components/doctors/DoctorTable";
import DoctorForm from "../../components/doctors/DoctorForm";

import { doctorApi } from "../../api/doctorApi";
import { departmentApi } from "../../api/departmentApi";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // ===========================
  // Fetch Doctors
  // ===========================
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await doctorApi.getAll();

      const result = response.data;

      setDoctors(
        Array.isArray(result)
          ? result
          : result?.data ?? []
      );
    } catch (err) {
      console.error("Failed to load doctors:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load doctors."
      );
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // Initial Load
  // ===========================
  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [doctorResponse, departmentResponse] =
          await Promise.all([
            doctorApi.getAll(),
            departmentApi.getAll(),
          ]);

        if (cancelled) return;

        const doctorResult = doctorResponse.data;
        const departmentResult =
          departmentResponse.data;

        setDoctors(
          Array.isArray(doctorResult)
            ? doctorResult
            : doctorResult?.data ?? []
        );

        setDepartments(
          Array.isArray(departmentResult)
            ? departmentResult
            : departmentResult?.data ?? []
        );
      } catch (err) {
        if (cancelled) return;

        console.error(
          "Failed to load doctor page:",
          err
        );

        setError(
          err.response?.data?.message ||
            "Failed to load doctors."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  // ===========================
  // Search Filter
  // ===========================
  const filteredDoctors = useMemo(() => {
    if (!search.trim()) {
      return doctors;
    }

    const query = search.toLowerCase();

    return doctors.filter((doctor) => {
      const fullName =
        doctor.fullName ||
        `${doctor.firstName ?? ""} ${
          doctor.lastName ?? ""
        }`;

      return (
        fullName.toLowerCase().includes(query) ||
        doctor.email
          ?.toLowerCase()
          .includes(query) ||
        doctor.phoneNumber
          ?.toLowerCase()
          .includes(query) ||
        doctor.specialization
          ?.toLowerCase()
          .includes(query) ||
        doctor.departmentName
          ?.toLowerCase()
          .includes(query)
      );
    });
  }, [doctors, search]);

  // ===========================
  // Delete Doctor
  // ===========================
  const handleDeleteDoctor = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await doctorApi.delete(id);

      // Remove deleted doctor immediately from UI
      setDoctors((prevDoctors) =>
        prevDoctors.filter(
          (doctor) => doctor.id !== id
        )
      );
    } catch (err) {
      console.error(
        "Failed to delete doctor:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Unable to delete doctor."
      );
    }
  };

  // ===========================
  // Edit Doctor
  // ===========================
  const handleEditDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setIsEditOpen(true);
  };

  // ===========================
  // Add Success
  // ===========================
  const handleAddSuccess = async () => {
    setIsAddOpen(false);

    await fetchDoctors();
  };

  // ===========================
  // Edit Success
  // ===========================
  const handleEditSuccess = async () => {
    setSelectedDoctor(null);
    setIsEditOpen(false);

    await fetchDoctors();
  };

  // ===========================
  // Loading
  // ===========================
  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Doctors"
          subtitle="Manage hospital doctors efficiently."
        />

        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-sm">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

            <p className="text-sm font-medium text-slate-600">
              Loading doctors...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // ===========================
  // Error
  // ===========================
  if (error && doctors.length === 0) {
    return (
      <MainLayout>
        <PageHeader
          title="Doctors"
          subtitle="Manage hospital doctors efficiently."
        />

        <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-600">
          {error}
        </div>

        <button
          type="button"
          onClick={fetchDoctors}
          className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </MainLayout>
    );
  }

  // ===========================
  // Main Page
  // ===========================
  return (
    <MainLayout>
      <PageHeader
        title="Doctors"
        subtitle="Manage hospital doctors efficiently."
      />

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* Toolbar */}
      <div className="mt-6">
        <DoctorToolbar
          search={search}
          setSearch={setSearch}
          onAdd={() => {
            setSelectedDoctor(null);
            setIsAddOpen(true);
          }}
        />
      </div>

      {/* ===========================
          Add Doctor Modal
          =========================== */}
      <Modal
        isOpen={isAddOpen}
        title="Add New Doctor"
        onClose={() => {
          setIsAddOpen(false);
        }}
      >
        <DoctorForm
          departments={departments}
          onSuccess={handleAddSuccess}
          onCancel={() => {
            setIsAddOpen(false);
          }}
        />
      </Modal>

      {/* ===========================
          Edit Doctor Modal
          =========================== */}
      <Modal
        isOpen={isEditOpen}
        title="Edit Doctor"
        onClose={() => {
          setSelectedDoctor(null);
          setIsEditOpen(false);
        }}
      >
        <DoctorForm
          initialData={selectedDoctor}
          departments={departments}
          onSuccess={handleEditSuccess}
          onCancel={() => {
            setSelectedDoctor(null);
            setIsEditOpen(false);
          }}
        />
      </Modal>

      {/* ===========================
          Doctors Table
          =========================== */}
      {filteredDoctors.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={
              search
                ? "No Doctors Found"
                : "No Doctors Added"
            }
            description={
              search
                ? "No doctors match your search."
                : "There are no doctors in the system yet."
            }
            buttonText={
              search
                ? undefined
                : "Add Your First Doctor"
            }
            onAction={
              search
                ? undefined
                : () => setIsAddOpen(true)
            }
          />
        </div>
      ) : (
        <>
          <div className="mt-6">
            <DoctorTable
              doctors={filteredDoctors}
              onEdit={handleEditDoctor}
              onDelete={handleDeleteDoctor}
            />
          </div>

          <Pagination
            total={filteredDoctors.length}
            page={1}
            pageSize={10}
          />
        </>
      )}
    </MainLayout>
  );
}