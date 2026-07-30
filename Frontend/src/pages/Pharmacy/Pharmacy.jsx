import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import EmptyState from "../../components/common/EmptyState";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";

import PharmacyToolbar from "../../components/pharmacy/PharmacyToolbar";
import InventorySummary from "../../components/pharmacy/InventorySummary";
import LowStockAlert from "../../components/pharmacy/LowStockAlert";
import MedicineTable from "../../components/pharmacy/MedicineTable";
import MedicineForm from "../../components/pharmacy/MedicineForm";

import { pharmacyApi } from "../../api/medicineApi";

export default function Pharmacy() {
  const [medicines, setMedicines] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [medicineToDelete, setMedicineToDelete] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  // ==========================
  // Load Medicines
  // ==========================

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await pharmacyApi.getAll();

      console.log(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load medicines.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // ==========================
  // Filtering
  // ==========================

  const filteredMedicines = useMemo(() => {
    return medicines.filter((medicine) => {
      const query = search.toLowerCase();

      const matchesSearch =
        medicine.name.toLowerCase().includes(query) ||
        medicine.category.toLowerCase().includes(query) ||
        medicine.supplier.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || medicine.category === category;

      const matchesStatus = status === "All" || medicine.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [medicines, search, category, status]);

  // ==========================
  // Add Medicine
  // ==========================

  const handleAddMedicine = async (medicine) => {
    try {
      await pharmacyApi.create(medicine);

      await fetchMedicines();

      setIsAddModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Unable to add medicine.");
    }
  };

  // ==========================
  // Edit Medicine
  // ==========================

  const handleEditMedicine = async (medicine) => {
    try {
      await pharmacyApi.update(medicine.id, medicine);

      await fetchMedicines();

      setEditingMedicine(null);
    } catch (err) {
      console.error(err);
      alert("Unable to update medicine.");
    }
  };

  // ==========================
  // Delete Medicine
  // ==========================

  const handleDeleteMedicine = async (id) => {
    try {
      await pharmacyApi.delete(id);

      await fetchMedicines();

      setMedicineToDelete(null);
    } catch (err) {
      console.error(err);
      alert("Unable to delete medicine.");
    }
  };

  // ==========================
  // Loading
  // ==========================

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Pharmacy"
          subtitle="Manage medicines and inventory."
        />

        <p className="mt-10 text-center">Loading medicines...</p>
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
          title="Pharmacy"
          subtitle="Manage medicines and inventory."
        />

        <p className="mt-10 text-center text-red-600">{error}</p>
      </MainLayout>
    );
  }
  return (
    <MainLayout>
      <PageHeader title="Pharmacy" subtitle="Manage medicines and inventory." />

      <InventorySummary medicines={medicines} />

      <LowStockAlert medicines={medicines} />

      <PharmacyToolbar
        onAdd={() => setIsAddModalOpen(true)}
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        status={status}
        setStatus={setStatus}
      />

      {filteredMedicines.length === 0 ? (
        <EmptyState
          title="No Medicines Found"
          description="Add your first medicine or adjust your search filters."
          buttonText="Add First Medicine"
          onAction={() => setIsAddModalOpen(true)}
        />
      ) : (
        <>
          <MedicineTable
            medicines={filteredMedicines}
            onEdit={setEditingMedicine}
            onDelete={setMedicineToDelete}
          />

          <Pagination total={filteredMedicines.length} page={1} pageSize={10} />
        </>
      )}

      {/* Add Medicine */}
      <Modal
        isOpen={isAddModalOpen}
        title="Add Medicine"
        onClose={() => setIsAddModalOpen(false)}
      >
        <MedicineForm
          onSuccess={handleAddMedicine}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Medicine */}
      <Modal
        isOpen={editingMedicine !== null}
        title="Edit Medicine"
        onClose={() => setEditingMedicine(null)}
      >
        <MedicineForm
          initialData={editingMedicine}
          onSuccess={handleEditMedicine}
          onCancel={() => setEditingMedicine(null)}
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={medicineToDelete !== null}
        title="Delete Medicine"
        message={
          medicineToDelete
            ? `Are you sure you want to delete ${medicineToDelete.name}?`
            : ""
        }
        onCancel={() => setMedicineToDelete(null)}
        onConfirm={() => {
          handleDeleteMedicine(medicineToDelete.id);
        }}
      />
    </MainLayout>
  );
}
