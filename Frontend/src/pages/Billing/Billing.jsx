import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import Pagination from "../../components/common/Pagination";

import BillingToolbar from "../../components/billing/BillingToolbar";
import BillingTable from "../../components/billing/BillingTable";
import BillingForm from "../../components/billing/BillingForm";

import billingApi from "../../api/billingApi";

export default function Billing() {
  const [billings, setBillings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [isAddOpen, setIsAddOpen] =
    useState(false);

  const [isEditOpen, setIsEditOpen] =
    useState(false);

  const [selectedBilling, setSelectedBilling] =
    useState(null);

  // =====================================================
  // Normalize API Response
  // =====================================================

  const extractBillings = (response) => {
    const result = response?.data;

    if (Array.isArray(result)) {
      return result;
    }

    if (Array.isArray(result?.data)) {
      return result.data;
    }

    if (
      Array.isArray(result?.data?.items)
    ) {
      return result.data.items;
    }

    if (
      Array.isArray(result?.data?.results)
    ) {
      return result.data.results;
    }

    if (Array.isArray(result?.items)) {
      return result.items;
    }

    if (Array.isArray(result?.results)) {
      return result.results;
    }

    console.warn(
      "Unexpected billing API response:",
      result,
    );

    return [];
  };

  // =====================================================
  // Fetch Billings
  // =====================================================

  const fetchBillings = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await billingApi.getAll();

      const billingData =
        extractBillings(response);

      setBillings(billingData);
    } catch (err) {
      console.error(
        "Failed to load billing records:",
        err,
      );

      setBillings([]);

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Failed to load billing records.",
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // Initial Load
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const loadBillings = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await billingApi.getAll();

        if (cancelled) {
          return;
        }

        const billingData =
          extractBillings(response);

        setBillings(billingData);
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Failed to load billing records:",
          err,
        );

        setBillings([]);

        setError(
          err.response?.data?.message ||
            err.response?.data?.title ||
            "Failed to load billing records.",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadBillings();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // Search
  // =====================================================

  const filteredBillings = useMemo(() => {
    if (!Array.isArray(billings)) {
      return [];
    }

    if (!search.trim()) {
      return billings;
    }

    const query =
      search.toLowerCase().trim();

    return billings.filter((billing) => {
      const patientName =
        billing.patientName ||
        billing.patient?.fullName ||
        [
          billing.patient?.firstName,
          billing.patient?.lastName,
        ]
          .filter(Boolean)
          .join(" ") ||
        "";

      const appointmentId =
        billing.appointmentId ||
        billing.appointment?.id ||
        "";

      const status =
        billing.status || "";

      const amount =
        billing.amount ??
        billing.totalAmount ??
        "";

      const paidAmount =
        billing.paidAmount ?? "";

      const consultationFee =
        billing.consultationFee ?? "";

      const billingId =
        billing.id || "";

      return (
        String(patientName)
          .toLowerCase()
          .includes(query) ||
        String(appointmentId)
          .toLowerCase()
          .includes(query) ||
        String(status)
          .toLowerCase()
          .includes(query) ||
        String(amount)
          .toLowerCase()
          .includes(query) ||
        String(paidAmount)
          .toLowerCase()
          .includes(query) ||
        String(consultationFee)
          .toLowerCase()
          .includes(query) ||
        String(billingId)
          .toLowerCase()
          .includes(query)
      );
    });
  }, [billings, search]);

  // =====================================================
  // Delete Billing
  // =====================================================

  const handleDeleteBilling = async (
    id,
  ) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this billing record?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await billingApi.delete(id);

      setBillings((previousBillings) =>
        Array.isArray(previousBillings)
          ? previousBillings.filter(
              (billing) =>
                billing.id !== id,
            )
          : [],
      );
    } catch (err) {
      console.error(
        "Failed to delete billing record:",
        err,
      );

      setError(
        err.response?.data?.message ||
          err.response?.data?.title ||
          "Unable to delete billing record.",
      );
    }
  };

  // =====================================================
  // Edit Billing
  // =====================================================

  const handleEditBilling = (
    billing,
  ) => {
    setSelectedBilling(billing);
    setIsEditOpen(true);
  };

  // =====================================================
  // Add Success
  // =====================================================

  const handleAddSuccess = async () => {
    setIsAddOpen(false);
    setSelectedBilling(null);

    await fetchBillings();
  };

  // =====================================================
  // Edit Success
  // =====================================================

  const handleEditSuccess = async () => {
    setIsEditOpen(false);
    setSelectedBilling(null);

    await fetchBillings();
  };

  // =====================================================
  // Open Add
  // =====================================================

  const handleOpenAdd = () => {
    setSelectedBilling(null);
    setIsAddOpen(true);
  };

  // =====================================================
  // Close Add
  // =====================================================

  const handleCloseAdd = () => {
    setIsAddOpen(false);
    setSelectedBilling(null);
  };

  // =====================================================
  // Close Edit
  // =====================================================

  const handleCloseEdit = () => {
    setIsEditOpen(false);
    setSelectedBilling(null);
  };

  // =====================================================
  // Loading
  // =====================================================

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Billing"
          subtitle="Manage hospital billing and payments."
        />

        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-sm">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

            <p className="text-sm font-medium text-slate-600">
              Loading billing records...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // =====================================================
  // Error
  // =====================================================

  if (
    error &&
    billings.length === 0
  ) {
    return (
      <MainLayout>
        <PageHeader
          title="Billing"
          subtitle="Manage hospital billing and payments."
        />

        <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-600">
          {error}
        </div>

        <button
          type="button"
          onClick={fetchBillings}
          className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </MainLayout>
    );
  }

  // =====================================================
  // Main Page
  // =====================================================

  return (
    <MainLayout>
      <PageHeader
        title="Billing"
        subtitle="Manage hospital billing and payments."
      />

      {/* Toolbar */}
      <BillingToolbar
        search={search}
        setSearch={setSearch}
        onAdd={handleOpenAdd}
      />

      {/* Error */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* Add Billing Modal */}
      <Modal
        isOpen={isAddOpen}
        title="Add Billing Record"
        onClose={handleCloseAdd}
      >
        <BillingForm
          onSuccess={handleAddSuccess}
          onCancel={handleCloseAdd}
        />
      </Modal>

      {/* Edit Billing Modal */}
      <Modal
        isOpen={isEditOpen}
        title="Edit Billing Record"
        onClose={handleCloseEdit}
      >
        <BillingForm
          initialData={selectedBilling}
          onSuccess={handleEditSuccess}
          onCancel={handleCloseEdit}
        />
      </Modal>

      {/* Billing Table / Empty State */}
      {filteredBillings.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={
              search
                ? "No Billing Records Found"
                : "No Billing Records Added"
            }
            description={
              search
                ? "No billing records match your search."
                : "There are no billing records in the system yet."
            }
            buttonText={
              search
                ? undefined
                : "Add Your First Billing Record"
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
          <BillingTable
            billings={filteredBillings}
            onEdit={handleEditBilling}
            onDelete={handleDeleteBilling}
          />

          <Pagination
            total={filteredBillings.length}
            page={1}
            pageSize={10}
          />
        </>
      )}
    </MainLayout>
  );
}