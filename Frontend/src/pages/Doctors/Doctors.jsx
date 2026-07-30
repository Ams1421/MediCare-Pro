import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import EmptyState from "../../components/common/EmptyState";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Modal from "../../components/common/Modal";

import DoctorToolbar from "../../components/doctors/DoctorToolbar";
import DoctorTable from "../../components/doctors/DoctorTable";
import DoctorForm from "../../components/doctors/DoctorForm";

import { doctorApi } from "../../api/doctorApi";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [editingDoctor, setEditingDoctor] = useState(null);
  const [doctorToDelete, setDoctorToDelete] = useState(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // ==========================
  // Load Doctors
  // ==========================

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await doctorApi.getAll();

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.data ?? [];

      setDoctors(data);
    } catch (err) {
      console.error("Failed to load doctors:", err);

      setError("Failed to load doctors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ==========================
  // Add Doctor
  // ==========================

  const handleAddDoctor = async (doctor) => {
    try {
      await doctorApi.create(doctor);

      await fetchDoctors();

      setIsAddModalOpen(false);
    } catch (err) {
      console.error("Unable to add doctor:", err);

      if (err.response?.status === 400) {
        alert("Invalid doctor data. Please check the form.");
      } else {
        alert("Unable to add doctor.");
      }
    }
  };

  // ==========================
  // Edit Doctor
  // ==========================

  const handleEditDoctor = async (doctor) => {
    try {
      await doctorApi.update(doctor.id, {
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        email: doctor.email,
        phoneNumber: doctor.phoneNumber,
        specialization: doctor.specialization,
        qualification: doctor.qualification,
        experienceYears: Number(doctor.experienceYears),
        consultationFee: Number(doctor.consultationFee),
        departmentId: doctor.departmentId,
      });

      await fetchDoctors();

      setEditingDoctor(null);
    } catch (err) {
      console.error("Unable to update doctor:", err);

      if (err.response?.status === 400) {
        alert("Invalid doctor data. Please check the form.");
      } else if (err.response?.status === 404) {
        alert("Doctor not found.");
      } else {
        alert("Unable to update doctor.");
      }
    }
  };

  // ==========================
  // Delete Doctor
  // ==========================

  const handleDeleteDoctor = async () => {
    if (!doctorToDelete) {
      return;
    }

    try {
      await doctorApi.delete(doctorToDelete.id);

      await fetchDoctors();

      setDoctorToDelete(null);
    } catch (err) {
      console.error("Unable to delete doctor:", err);

      if (err.response?.status === 403) {
        alert("Only Admin users can delete doctors.");
      } else if (err.response?.status === 404) {
        alert("Doctor not found.");
      } else {
        alert("Unable to delete doctor.");
      }
    }
  };

  // ==========================
  // Search
  // ==========================

  const filteredDoctors = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return doctors;
    }

    return doctors.filter((doctor) => {
      const fullName = `${doctor.firstName ?? ""} ${
        doctor.lastName ?? ""
      }`
        .trim()
        .toLowerCase();

      const specialization =
        doctor.specialization?.toLowerCase() ?? "";

      const department =
        doctor.departmentName?.toLowerCase() ?? "";

      const qualification =
        doctor.qualification?.toLowerCase() ?? "";

      const email = doctor.email?.toLowerCase() ?? "";

      const phone = doctor.phoneNumber?.toLowerCase() ?? "";

      return (
        fullName.includes(query) ||
        specialization.includes(query) ||
        department.includes(query) ||
        qualification.includes(query) ||
        email.includes(query) ||
        phone.includes(query)
      );
    });
  }, [doctors, search]);

  // ==========================
  // Loading
  // ==========================

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Doctors"
          subtitle="Manage hospital doctors efficiently."
        />

        <p className="mt-10 text-center">
          Loading doctors...
        </p>
      </MainLayout>
    );
  }

  // ==========================
  // Error
  // ==========================

  if (error) {
    return (
      <MainLayout>
        <PageHeader
          title="Doctors"
          subtitle="Manage hospital doctors efficiently."
        />

        <p className="mt-10 text-center text-red-600">
          {error}
        </p>
      </MainLayout>
    );
  }

  // ==========================
  // Page
  // ==========================

  return (
    <MainLayout>
      <PageHeader
        title="Doctors"
        subtitle="Manage hospital doctors efficiently."
      />

      <DoctorToolbar
        onAdd={() => setIsAddModalOpen(true)}
        search={search}
        setSearch={setSearch}
      />

      {filteredDoctors.length === 0 ? (
        <EmptyState
          title="No Doctors Found"
          description={
            search
              ? "No doctors match your search."
              : "There are no doctors in the system yet."
          }
          buttonText="Add Your First Doctor"
          onAction={() => setIsAddModalOpen(true)}
        />
      ) : (
        <>
          <DoctorTable
            doctors={filteredDoctors}
            onEdit={setEditingDoctor}
            onDelete={setDoctorToDelete}
          />

          <Pagination
            total={filteredDoctors.length}
            page={1}
            pageSize={10}
          />
        </>
      )}

      {/* Add Doctor Modal */}
      <Modal
        isOpen={isAddModalOpen}
        title="Add Doctor"
        onClose={() => setIsAddModalOpen(false)}
      >
        <DoctorForm
          onSuccess={handleAddDoctor}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Doctor Modal */}
      <Modal
        isOpen={editingDoctor !== null}
        title="Edit Doctor"
        onClose={() => setEditingDoctor(null)}
      >
        <DoctorForm
          initialData={editingDoctor}
          onSuccess={handleEditDoctor}
          onCancel={() => setEditingDoctor(null)}
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={doctorToDelete !== null}
        title="Delete Doctor"
        message={
          doctorToDelete
            ? `Are you sure you want to delete Dr. ${
                doctorToDelete.firstName ?? ""
              } ${doctorToDelete.lastName ?? ""}?`
            : ""
        }
        onCancel={() => setDoctorToDelete(null)}
        onConfirm={handleDeleteDoctor}
      />
    </MainLayout>
  );
}