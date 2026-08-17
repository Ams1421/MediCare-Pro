import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import Pagination from "../../components/common/Pagination";

import MedicineToolbar from "../../components/medicines/MedicineToolbar";
import MedicineTable from "../../components/medicines/MedicineTable";
import MedicineForm from "../../components/medicines/MedicineForm";

import medicineApi from "../../api/medicineApi";

export default function Medicines() {
  const [medicines, setMedicines] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [selectedMedicine, setSelectedMedicine] =
    useState(null);

  // ==========================================
  // Normalize API Response
  // ==========================================

  const extractMedicines = (response) => {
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

    // Result<T> -> items
    if (Array.isArray(result?.items)) {
      return result.items;
    }

    // Result<T> -> data.results
    if (Array.isArray(result?.data?.results)) {
      return result.data.results;
    }

    // Result<T> -> results
    if (Array.isArray(result?.results)) {
      return result.results;
    }

    console.warn(
      "Unexpected medicine API response:",
      result,
    );

    return [];
  };

  // ==========================================
  // Fetch Medicines
  // ==========================================

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await medicineApi.getAll();

      const medicineData =
        extractMedicines(response);

      setMedicines(medicineData);
    } catch (err) {
      console.error(
        "Failed to load medicines:",
        err,
      );

      setMedicines([]);

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Failed to load medicines.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Initial Load
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    const loadMedicines = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await medicineApi.getAll();

        if (cancelled) {
          return;
        }

        const medicineData =
          extractMedicines(response);

        setMedicines(medicineData);
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Failed to load medicines:",
          err,
        );

        setMedicines([]);

        setError(
          err.response?.data?.message ||
            err.response?.data?.title ||
            "Failed to load medicines.",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadMedicines();

    return () => {
      cancelled = true;
    };
  }, []);

  // ==========================================
  // Search
  // ==========================================

  const filteredMedicines = useMemo(() => {
    if (!Array.isArray(medicines)) {
      return [];
    }

    if (!search.trim()) {
      return medicines;
    }

    const query = search
      .toLowerCase()
      .trim();

    return medicines.filter((medicine) => {
      const name =
        medicine.name || "";

      const genericName =
        medicine.genericName || "";

      const manufacturer =
        medicine.manufacturer || "";

      const category =
        medicine.category || "";

      const dosageForm =
        medicine.dosageForm || "";

      const strength =
        medicine.strength || "";

      const unitPrice =
        medicine.unitPrice ?? "";

      const stockQuantity =
        medicine.stockQuantity ?? "";

      const reorderLevel =
        medicine.reorderLevel ?? "";

      const medicineId =
        medicine.id || "";

      return (
        String(name)
          .toLowerCase()
          .includes(query) ||
        String(genericName)
          .toLowerCase()
          .includes(query) ||
        String(manufacturer)
          .toLowerCase()
          .includes(query) ||
        String(category)
          .toLowerCase()
          .includes(query) ||
        String(dosageForm)
          .toLowerCase()
          .includes(query) ||
        String(strength)
          .toLowerCase()
          .includes(query) ||
        String(unitPrice)
          .toLowerCase()
          .includes(query) ||
        String(stockQuantity)
          .toLowerCase()
          .includes(query) ||
        String(reorderLevel)
          .toLowerCase()
          .includes(query) ||
        String(medicineId)
          .toLowerCase()
          .includes(query)
      );
    });
  }, [medicines, search]);

  // ==========================================
  // Delete Medicine
  // ==========================================

  const handleDeleteMedicine = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this medicine?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await medicineApi.delete(id);

      setMedicines((previousMedicines) =>
        previousMedicines.filter(
          (medicine) =>
            medicine.id !== id,
        ),
      );
    } catch (err) {
      console.error(
        "Failed to delete medicine:",
        err,
      );

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Unable to delete medicine.",
      );
    }
  };

  // ==========================================
  // Edit Medicine
  // ==========================================

  const handleEditMedicine = (
    medicine,
  ) => {
    setSelectedMedicine(medicine);
    setIsEditOpen(true);
  };

  // ==========================================
  // Add Success
  // ==========================================

  const handleAddSuccess = async () => {
    setIsAddOpen(false);
    setSelectedMedicine(null);

    await fetchMedicines();
  };

  // ==========================================
  // Edit Success
  // ==========================================

  const handleEditSuccess = async () => {
    setIsEditOpen(false);
    setSelectedMedicine(null);

    await fetchMedicines();
  };

  // ==========================================
  // Loading
  // ==========================================

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Medicines"
          subtitle="Manage medicines, stock and pricing."
        />

        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-sm">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

            <p className="text-sm font-medium text-slate-600">
              Loading medicines...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // ==========================================
  // Error
  // ==========================================

  if (
    error &&
    medicines.length === 0
  ) {
    return (
      <MainLayout>
        <PageHeader
          title="Medicines"
          subtitle="Manage medicines, stock and pricing."
        />

        <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-600">
          {error}
        </div>

        <button
          type="button"
          onClick={fetchMedicines}
          className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </MainLayout>
    );
  }

  // ==========================================
  // Main Page
  // ==========================================

  return (
    <MainLayout>
      <PageHeader
        title="Medicines"
        subtitle="Manage medicines, stock and pricing."
      />

      {/* Toolbar */}
      <MedicineToolbar
        onAdd={() => {
          setSelectedMedicine(null);
          setIsAddOpen(true);
        }}
        search={search}
        setSearch={setSearch}
      />

      {/* General Error */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* Add Medicine */}
      <Modal
        isOpen={isAddOpen}
        title="Add Medicine"
        onClose={() => {
          setIsAddOpen(false);
          setSelectedMedicine(null);
        }}
      >
        <MedicineForm
          onSuccess={handleAddSuccess}
          onCancel={() => {
            setIsAddOpen(false);
            setSelectedMedicine(null);
          }}
        />
      </Modal>

      {/* Edit Medicine */}
      <Modal
        isOpen={isEditOpen}
        title="Edit Medicine"
        onClose={() => {
          setIsEditOpen(false);
          setSelectedMedicine(null);
        }}
      >
        <MedicineForm
          initialData={selectedMedicine}
          onSuccess={handleEditSuccess}
          onCancel={() => {
            setIsEditOpen(false);
            setSelectedMedicine(null);
          }}
        />
      </Modal>

      {/* Table / Empty State */}
      {filteredMedicines.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={
              search
                ? "No Medicines Found"
                : "No Medicines Added"
            }
            description={
              search
                ? "No medicines match your search."
                : "There are no medicines in the system yet."
            }
            buttonText={
              search
                ? undefined
                : "Add Your First Medicine"
            }
            onAction={
              search
                ? undefined
                : () => {
                    setSelectedMedicine(null);
                    setIsAddOpen(true);
                  }
            }
          />
        </div>
      ) : (
        <>
          <div className="mt-6">
            <MedicineTable
              medicines={
                filteredMedicines
              }
              onEdit={
                handleEditMedicine
              }
              onDelete={
                handleDeleteMedicine
              }
            />
          </div>

          <Pagination
            total={
              filteredMedicines.length
            }
            page={1}
            pageSize={10}
          />
        </>
      )}
    </MainLayout>
  );
}