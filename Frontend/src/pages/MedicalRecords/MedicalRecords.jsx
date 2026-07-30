import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import EmptyState from "../../components/common/EmptyState";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";

import MedicalRecordToolbar from "../../components/medical-records/MedicalRecordToolbar";
import MedicalRecordTable from "../../components/medical-records/MedicalRecordTable";
import MedicalRecordForm from "../../components/medical-records/MedicalRecordForm";

import medicalRecordApi from "../../api/medicalRecordApi";

export default function MedicalRecords() {
  const [medicalRecords, setMedicalRecords] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [recordToDelete, setRecordToDelete] = useState(null);

  const [search, setSearch] = useState("");

  // ==========================
  // Load Medical Records
  // ==========================

  const fetchMedicalRecords = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await medicalRecordApi.getAll();

      setMedicalRecords(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load medical records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicalRecords();
  }, []);

  // ==========================
  // Search Filter
  // ==========================

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    return medicalRecords.filter((record) => {
      return (
        record.diagnosis?.toLowerCase().includes(query) ||
        record.symptoms?.toLowerCase().includes(query) ||
        record.treatment?.toLowerCase().includes(query) ||
        record.prescription?.toLowerCase().includes(query) ||
        record.notes?.toLowerCase().includes(query)
      );
    });
  }, [medicalRecords, search]);

  // ==========================
  // Add Medical Record
  // ==========================

  const handleAddRecord = async (record) => {
    try {
      await medicalRecordApi.create(record);

      await fetchMedicalRecords();

      setIsAddModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Unable to create medical record.");
    }
  };

  // ==========================
  // Edit Medical Record
  // ==========================

  const handleEditRecord = async (record) => {
    try {
      await medicalRecordApi.update(record.id, record);

      await fetchMedicalRecords();

      setEditingRecord(null);
    } catch (err) {
      console.error(err);
      alert("Unable to update medical record.");
    }
  };

  // ==========================
  // Delete Medical Record
  // ==========================

  const handleDeleteRecord = async (id) => {
    try {
      await medicalRecordApi.delete(id);

      await fetchMedicalRecords();

      setRecordToDelete(null);
    } catch (err) {
      console.error(err);
      alert("Unable to delete medical record.");
    }
  };

  // ==========================
  // Loading State
  // ==========================

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Medical Records"
          subtitle="Manage patient medical records."
        />

        <p className="mt-10 text-center">Loading medical records...</p>
      </MainLayout>
    );
  }

  // ==========================
  // Error State
  // ==========================

  if (error) {
    return (
      <MainLayout>
        <PageHeader
          title="Medical Records"
          subtitle="Manage patient medical records."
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
        title="Medical Records"
        subtitle="Manage patient medical records."
      />

      <MedicalRecordToolbar
        onAdd={() => setIsAddModalOpen(true)}
        search={search}
        setSearch={setSearch}
      />

      {filteredRecords.length === 0 ? (
        <EmptyState
          title="No Medical Records Found"
          description="Create your first medical record."
          buttonText="Add Medical Record"
          onAction={() => setIsAddModalOpen(true)}
        />
      ) : (
        <>
          <MedicalRecordTable
            medicalRecords={filteredRecords}
            onEdit={setEditingRecord}
            onDelete={setRecordToDelete}
          />

          <Pagination
            total={filteredRecords.length}
            page={1}
            pageSize={10}
          />
        </>
      )}

      {/* Add Medical Record */}

      <Modal
        isOpen={isAddModalOpen}
        title="Add Medical Record"
        onClose={() => setIsAddModalOpen(false)}
      >
        <MedicalRecordForm
          onSuccess={handleAddRecord}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Medical Record */}

      <Modal
        isOpen={editingRecord !== null}
        title="Edit Medical Record"
        onClose={() => setEditingRecord(null)}
      >
        <MedicalRecordForm
          initialData={editingRecord}
          onSuccess={handleEditRecord}
          onCancel={() => setEditingRecord(null)}
        />
      </Modal>

      {/* Delete Confirmation */}

      <ConfirmDialog
        isOpen={recordToDelete !== null}
        title="Delete Medical Record"
        message={
          recordToDelete
            ? "Are you sure you want to delete this medical record?"
            : ""
        }
        onCancel={() => setRecordToDelete(null)}
        onConfirm={() => {
          handleDeleteRecord(recordToDelete.id);
        }}
      />
    </MainLayout>
  );
}