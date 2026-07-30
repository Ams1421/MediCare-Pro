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

      setPatients(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load patients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ===========================
  // Search Filter
  // ===========================
  const filteredPatients = useMemo(() => {
    if (!search.trim()) return patients;

    const query = search.toLowerCase();

    return patients.filter(
      (patient) =>
        patient.firstName?.toLowerCase().includes(query) ||
        patient.lastName?.toLowerCase().includes(query) ||
        patient.email?.toLowerCase().includes(query) ||
        patient.phoneNumber?.toLowerCase().includes(query)
    );
  }, [patients, search]);

  // ===========================
  // Delete
  // ===========================
  const handleDeletePatient = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmed) return;

    try {
      await patientApi.delete(id);

      fetchPatients();
    } catch (err) {
      console.error(err);
      alert("Unable to delete patient.");
    }
  };

  // ===========================
  // Edit
  // ===========================
  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setIsEditOpen(true);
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
  if (error) {
    return (
      <MainLayout>
        <PageHeader
          title="Patients"
          subtitle="Manage hospital patients efficiently."
        />

        <p className="mt-10 text-center text-red-600">
          {error}
        </p>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <PageHeader
        title="Patients"
        subtitle="Manage hospital patients efficiently."
      />

      <PatientToolbar
        search={search}
        setSearch={setSearch}
        onAdd={() => setIsAddOpen(true)}
      />

      {/* Add Patient */}
      <Modal
        isOpen={isAddOpen}
        title="Add New Patient"
        onClose={() => setIsAddOpen(false)}
      >
        <PatientForm
          onSuccess={() => {
            setIsAddOpen(false);
            fetchPatients();
          }}
          onCancel={() => setIsAddOpen(false)}
        />
      </Modal>

      {/* Edit Patient */}
      <Modal
        isOpen={isEditOpen}
        title="Edit Patient"
        onClose={() => {
          setSelectedPatient(null);
          setIsEditOpen(false);
        }}
      >
        <PatientForm
          initialData={selectedPatient}
          onSuccess={() => {
            setSelectedPatient(null);
            setIsEditOpen(false);
            fetchPatients();
          }}
          onCancel={() => {
            setSelectedPatient(null);
            setIsEditOpen(false);
          }}
        />
      </Modal>

      {filteredPatients.length === 0 ? (
        <EmptyState
          title="No Patients Found"
          description="There are no patients in the system yet."
          buttonText="Add Your First Patient"
          onAction={() => setIsAddOpen(true)}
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