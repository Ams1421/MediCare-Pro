import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import Pagination from "../../components/common/Pagination";

import MedicalRecordToolbar from "../../components/medicalRecords/MedicalRecordToolbar";
import MedicalRecordTable from "../../components/medicalRecords/MedicalRecordTable";
import MedicalRecordForm from "../../components/medicalRecords/MedicalRecordForm";

import medicalRecordApi from "../../api/medicalRecordApi";

function extractMedicalRecords(response) {
  const result = response?.data;

  // Direct array
  if (Array.isArray(result)) {
    return result;
  }

  // Result<T> -> data
  if (Array.isArray(result?.data)) {
    return result.data;
  }

  // Result<T> -> data.items
  if (Array.isArray(result?.data?.items)) {
    return result.data.items;
  }

  // Result<T> -> data.results
  if (Array.isArray(result?.data?.results)) {
    return result.data.results;
  }

  // Direct items
  if (Array.isArray(result?.items)) {
    return result.items;
  }

  // Direct results
  if (Array.isArray(result?.results)) {
    return result.results;
  }

  return [];
}

export default function MedicalRecords() {
  const [medicalRecords, setMedicalRecords] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [selectedRecord, setSelectedRecord] = useState(null);

  // =====================================================
  // FETCH MEDICAL RECORDS
  // =====================================================

  const fetchMedicalRecords = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await medicalRecordApi.getAll();

      const records = extractMedicalRecords(response);

      setMedicalRecords(records);
    } catch (err) {
      console.error(
        "Failed to load medical records:",
        err
      );

      setMedicalRecords([]);

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.title ||
          "Failed to load medical records."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const loadRecords = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await medicalRecordApi.getAll();

        if (cancelled) {
          return;
        }

        const records =
          extractMedicalRecords(response);

        setMedicalRecords(records);
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Failed to load medical records:",
          err
        );

        setMedicalRecords([]);

        setError(
          err?.response?.data?.message ||
            err?.response?.data?.title ||
            "Failed to load medical records."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadRecords();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredMedicalRecords = useMemo(() => {
    if (!Array.isArray(medicalRecords)) {
      return [];
    }

    const query = search.trim().toLowerCase();

    if (!query) {
      return medicalRecords;
    }

    return medicalRecords.filter((record) => {
      const patientName =
        record?.patientName || "";

      const doctorName =
        record?.doctorName || "";

      const diagnosis =
        record?.diagnosis || "";

      const treatment =
        record?.treatment || "";

      const prescription =
        record?.prescription || "";

      const remarks =
        record?.remarks || "";

      const notes =
        record?.notes || "";

      const visitDate =
        record?.visitDate
          ? new Date(record.visitDate)
              .toLocaleDateString("en-GB")
          : "";

      return [
        patientName,
        doctorName,
        diagnosis,
        treatment,
        prescription,
        remarks,
        notes,
        visitDate,
      ].some((value) =>
        String(value)
          .toLowerCase()
          .includes(query)
      );
    });
  }, [medicalRecords, search]);

  // =====================================================
  // OPEN ADD
  // =====================================================

  const handleOpenAdd = () => {
    setSelectedRecord(null);
    setIsAddOpen(true);
  };

  // =====================================================
  // CLOSE ADD
  // =====================================================

  const handleCloseAdd = () => {
    setSelectedRecord(null);
    setIsAddOpen(false);
  };

  // =====================================================
  // EDIT
  // =====================================================

  const handleEditMedicalRecord = (record) => {
    setSelectedRecord(record);
    setIsEditOpen(true);
  };

  // =====================================================
  // CLOSE EDIT
  // =====================================================

  const handleCloseEdit = () => {
    setSelectedRecord(null);
    setIsEditOpen(false);
  };

  // =====================================================
  // ADD SUCCESS
  // =====================================================

  const handleAddSuccess = async () => {
    setIsAddOpen(false);
    setSelectedRecord(null);

    await fetchMedicalRecords();
  };

  // =====================================================
  // EDIT SUCCESS
  // =====================================================

  const handleEditSuccess = async () => {
    setIsEditOpen(false);
    setSelectedRecord(null);

    await fetchMedicalRecords();
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDeleteMedicalRecord = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this medical record?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await medicalRecordApi.delete(id);

      setMedicalRecords((previousRecords) =>
        previousRecords.filter(
          (record) => record.id !== id
        )
      );
    } catch (err) {
      console.error(
        "Failed to delete medical record:",
        err
      );

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.title ||
          "Unable to delete medical record."
      );
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Medical Records"
          subtitle="Manage patient medical records."
        />

        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-sm">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

            <p className="text-sm font-medium text-slate-600">
              Loading medical records...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // =====================================================
  // ERROR WITH NO DATA
  // =====================================================

  if (
    error &&
    medicalRecords.length === 0
  ) {
    return (
      <MainLayout>
        <PageHeader
          title="Medical Records"
          subtitle="Manage patient medical records."
        />

        <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-600">
          {error}
        </div>

        <button
          type="button"
          onClick={fetchMedicalRecords}
          className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </MainLayout>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <MainLayout>
      <PageHeader
        title="Medical Records"
        subtitle="Manage patient medical records."
      />

      {/* TOOLBAR */}
      <MedicalRecordToolbar
        onAdd={handleOpenAdd}
        search={search}
        setSearch={setSearch}
      />

      {/* GENERAL ERROR */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* ADD MEDICAL RECORD */}
      <Modal
        isOpen={isAddOpen}
        title="Add Medical Record"
        onClose={handleCloseAdd}
      >
        <MedicalRecordForm
          onSuccess={handleAddSuccess}
          onCancel={handleCloseAdd}
        />
      </Modal>

      {/* EDIT MEDICAL RECORD */}
      <Modal
        isOpen={isEditOpen}
        title="Edit Medical Record"
        onClose={handleCloseEdit}
      >
        <MedicalRecordForm
          initialData={selectedRecord}
          onSuccess={handleEditSuccess}
          onCancel={handleCloseEdit}
        />
      </Modal>

      {/* TABLE / EMPTY STATE */}
      {filteredMedicalRecords.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={
              search
                ? "No Medical Records Found"
                : "No Medical Records Added"
            }
            description={
              search
                ? "No medical records match your search."
                : "There are no medical records in the system yet."
            }
            buttonText={
              search
                ? undefined
                : "Add Your First Medical Record"
            }
            onAction={
              search
                ? undefined
                : handleOpenAdd
            }
          />
        </div>
      ) : (
        <>
          <div className="mt-6">
            <MedicalRecordTable
              medicalRecords={
                filteredMedicalRecords
              }
              onEdit={
                handleEditMedicalRecord
              }
              onDelete={
                handleDeleteMedicalRecord
              }
            />
          </div>

          <Pagination
            total={
              filteredMedicalRecords.length
            }
            page={1}
            pageSize={10}
          />
        </>
      )}
    </MainLayout>
  );
}