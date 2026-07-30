import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import EmptyState from "../../components/common/EmptyState";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Modal from "../../components/common/Modal";

import BillingToolbar from "../../components/billing/BillingToolbar";
import BillingSummary from "../../components/billing/BillingSummary";
import BillingTable from "../../components/billing/BillingTable";
import BillingForm from "../../components/billing/BillingForm";

import { billingApi } from "../../api/billingApi";

export default function Billing() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBill, setEditingBill] = useState(null);
  const [billToDelete, setBillToDelete] = useState(null);

  const [search, setSearch] = useState("");

  const fetchBills = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await billingApi.getAll();

      setBills(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load billing records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const filteredBills = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bills.filter((bill) => {
      return (
        bill.paymentMethod?.toLowerCase().includes(query) ||
        bill.paymentStatus?.toLowerCase().includes(query) ||
        bill.notes?.toLowerCase().includes(query)
      );
    });
  }, [bills, search]);

  const handleAddBill = async (bill) => {
    try {
      await billingApi.create(bill);

      fetchBills();

      setIsAddModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Unable to create invoice.");
    }
  };

  const handleEditBill = async (bill) => {
    try {
      await billingApi.update(bill.id, bill);

      fetchBills();

      setEditingBill(null);
    } catch (err) {
      console.error(err);
      alert("Unable to update invoice.");
    }
  };

  const handleDeleteBill = async (id) => {
    try {
      await billingApi.delete(id);

      fetchBills();

      setBillToDelete(null);
    } catch (err) {
      console.error(err);
      alert("Unable to delete invoice.");
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Billing"
          subtitle="Manage invoices and patient payments."
        />

        <p className="mt-10 text-center">
          Loading billing records...
        </p>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <PageHeader
          title="Billing"
          subtitle="Manage invoices and patient payments."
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
        title="Billing"
        subtitle="Manage invoices and patient payments."
      />

      <BillingSummary bills={bills} />

      <BillingToolbar
        onAdd={() => setIsAddModalOpen(true)}
        search={search}
        setSearch={setSearch}
      />

      {filteredBills.length === 0 ? (
        <EmptyState
          title="No Bills Found"
          description="Create your first invoice."
          buttonText="Create Invoice"
          onAction={() => setIsAddModalOpen(true)}
        />
      ) : (
        <>
          <BillingTable
            bills={filteredBills}
            onEdit={setEditingBill}
            onDelete={setBillToDelete}
          />

          <Pagination
            total={filteredBills.length}
            page={1}
            pageSize={10}
          />
        </>
      )}

      <Modal
        isOpen={isAddModalOpen}
        title="Create Invoice"
        onClose={() => setIsAddModalOpen(false)}
      >
        <BillingForm
          onSuccess={handleAddBill}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={editingBill !== null}
        title="Edit Invoice"
        onClose={() => setEditingBill(null)}
      >
        <BillingForm
          initialData={editingBill}
          onSuccess={handleEditBill}
          onCancel={() => setEditingBill(null)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={billToDelete !== null}
        title="Delete Invoice"
        message={
          billToDelete
            ? "Are you sure you want to delete this invoice?"
            : ""
        }
        onCancel={() => setBillToDelete(null)}
        onConfirm={() => handleDeleteBill(billToDelete.id)}
      />
    </MainLayout>
  );
}