import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import Pagination from "../../components/common/Pagination";

import PatientToolbar from "../../components/patients/PatientToolbar";
import PatientTable from "../../components/patients/PatientTable";
import PatientForm from "../../components/patients/PatientForm";

import { patientApi } from "../../api/patientApi";

export default function Patients() {
  const [patients, setPatients] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);

  const [selectedPatient, setSelectedPatient] = useState(null);

  // ===========================
  // Fetch Patients
  // ===========================
  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await patientApi.getAll();

      const result = response.data;

      setPatients(
        Array.isArray(result)
          ? result
          : result?.data ?? []
      );
    } catch (err) {
      console.error("Failed to load patients:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Failed to load patients."
      );
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // Initial Load
  // ===========================
  useEffect(() => {
    // The API request is intentionally triggered
    // when the Patients page is mounted.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPatients();
  }, []);

  // ===========================
  // Search Filter
  // ===========================
  const filteredPatients = useMemo(() => {
    if (!search.trim()) {
      return patients;
    }

    const query = search.toLowerCase();

    return patients.filter(
      (patient) =>
        patient.firstName
          ?.toLowerCase()
          .includes(query) ||
        patient.lastName
          ?.toLowerCase()
          .includes(query) ||
        patient.email
          ?.toLowerCase()
          .includes(query) ||
        patient.phoneNumber
          ?.toLowerCase()
          .includes(query)
    );
  }, [patients, search]);

  // ===========================
  // Delete Patient
  // ===========================
  const handleDeletePatient = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await patientApi.delete(id);

      await fetchPatients();
    } catch (err) {
      console.error("Failed to delete patient:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Unable to delete patient."
      );
    }
  };

  // ===========================
  // Edit Patient
  // ===========================
  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setIsEditOpen(true);
  };

  // ===========================
  // Close Edit Modal
  // ===========================
  const handleCloseEdit = () => {
    setSelectedPatient(null);
    setIsEditOpen(false);
  };

  // ===========================
  // Loading
  // ===========================
  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Patients"
          subtitle="Manage hospital patients efficiently."
        />

        <p className="mt-10 text-center text-slate-500">
          Loading patients...
        </p>
      </MainLayout>
    );
  }

  // ===========================
  // Error
  // ===========================
  if (error && patients.length === 0) {
    return (
      <MainLayout>
        <PageHeader
          title="Patients"
          subtitle="Manage hospital patients efficiently."
        />

        <div className="mt-10 rounded-2xl border border-red-100 bg-red-50 p-5 text-center">
          <p className="text-sm font-medium text-red-600">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchPatients}
            className="mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <PageHeader
        title="Patients"
        subtitle="Manage hospital patients efficiently."
      />

      {/* Search + Add Patient */}
      <PatientToolbar
        search={search}
        setSearch={setSearch}
        onAdd={() => setIsAddOpen(true)}
      />

      {/* General Error */}
      {error && patients.length > 0 && (
        <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* ===========================
          Add Patient Modal
         =========================== */}
      <Modal
        isOpen={isAddOpen}
        title="Add New Patient"
        onClose={() => setIsAddOpen(false)}
      >
        <PatientForm
          key="add-patient"
          onSuccess={async () => {
            setIsAddOpen(false);

            await fetchPatients();
          }}
          onCancel={() => setIsAddOpen(false)}
        />
      </Modal>

      {/* ===========================
          Edit Patient Modal
         =========================== */}
      <Modal
        isOpen={isEditOpen}
        title="Edit Patient"
        onClose={handleCloseEdit}
      >
        <PatientForm
          key={selectedPatient?.id ?? "edit-patient"}
          initialData={selectedPatient}
          onSuccess={async () => {
            setSelectedPatient(null);
            setIsEditOpen(false);

            await fetchPatients();
          }}
          onCancel={handleCloseEdit}
        />
      </Modal>

      {/* ===========================
          Patient Table / Empty State
         =========================== */}
      {filteredPatients.length === 0 ? (
        <EmptyState
          title={
            search.trim()
              ? "No Patients Found"
              : "No Patients Found"
          }
          description={
            search.trim()
              ? "No patients match your search."
              : "There are no patients in the system yet."
          }
          buttonText="Add Your First Patient"
          onAction={() => {
            setSearch("");
            setIsAddOpen(true);
          }}
        />
      ) : (
        <>
          <PatientTable
            patients={filteredPatients}
            onEdit={handleEditPatient}
            onDelete={handleDeletePatient}
          />

          <Pagination
            total={filteredPatients.length}
            page={1}
            pageSize={10}
          />
        </>
      )}
    </MainLayout>
  );
}