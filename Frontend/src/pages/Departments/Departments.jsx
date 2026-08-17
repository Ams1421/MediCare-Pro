import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import Pagination from "../../components/common/Pagination";

import DepartmentToolbar from "../../components/department/DepartmentToolbar";
import DepartmentForm from "../../components/department/DepartmentForm";
import DepartmentTable from "../../components/department/DepartmentTable";

import { departmentApi } from "../../api/departmentApi";

function extractDepartments(response) {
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

  if (Array.isArray(result?.items)) {
    return result.items;
  }

  if (
    Array.isArray(result?.data?.results)
  ) {
    return result.data.results;
  }

  if (Array.isArray(result?.results)) {
    return result.results;
  }

  console.warn(
    "Unexpected department API response:",
    result,
  );

  return [];
}

export default function Departments() {
  const [departments, setDepartments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [editingDepartment, setEditingDepartment] =
    useState(null);

  // =====================================================
  // LOAD DEPARTMENTS
  // =====================================================

  const loadDepartments =
    useCallback(async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await departmentApi.getAll();

        const departmentData =
          extractDepartments(response);

        setDepartments(departmentData);
      } catch (err) {
        console.error(
          "Failed to load departments:",
          err,
        );

        setDepartments([]);

        setError(
          err?.response?.data?.message ||
            err?.response?.data?.title ||
            "Unable to load departments.",
        );
      } finally {
        setLoading(false);
      }
    }, []);

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (cancelled) {
        return;
      }

      await loadDepartments();
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [loadDepartments]);

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredDepartments = useMemo(() => {
    if (!search.trim()) {
      return departments;
    }

    const query =
      search.trim().toLowerCase();

    return departments.filter(
      (department) =>
        String(
          department.name ?? "",
        )
          .toLowerCase()
          .includes(query) ||
        String(
          department.description ?? "",
        )
          .toLowerCase()
          .includes(query) ||
        String(
          department.id ?? "",
        )
          .toLowerCase()
          .includes(query),
    );
  }, [departments, search]);

  // =====================================================
  // CREATE
  // =====================================================

  const handleCreate = () => {
    setEditingDepartment(null);
    setShowForm(true);
    setError("");
  };

  // =====================================================
  // EDIT
  // =====================================================

  const handleEdit = (department) => {
    setEditingDepartment(department);
    setShowForm(true);
    setError("");
  };

  // =====================================================
  // CANCEL
  // =====================================================

  const handleCancel = () => {
    setEditingDepartment(null);
    setShowForm(false);
    setError("");
  };

  // =====================================================
  // SAVED
  // =====================================================

  const handleSaved = async () => {
    setEditingDepartment(null);
    setShowForm(false);

    await loadDepartments();
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await departmentApi.delete(id);

      await loadDepartments();
    } catch (err) {
      console.error(
        "Failed to delete department:",
        err,
      );

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.title ||
          "Unable to delete department.",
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
          title="Departments"
          subtitle="Manage hospital departments and their descriptions."
        />

        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-sm">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

            <p className="text-sm font-medium text-slate-600">
              Loading departments...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (
    error &&
    departments.length === 0
  ) {
    return (
      <MainLayout>
        <PageHeader
          title="Departments"
          subtitle="Manage hospital departments and their descriptions."
        />

        <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-600">
          {error}
        </div>

        <button
          type="button"
          onClick={loadDepartments}
          className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </MainLayout>
    );
  }

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <MainLayout>
      <PageHeader
        title="Departments"
        subtitle="Manage hospital departments and their descriptions."
      />

      {/* Toolbar */}
      <DepartmentToolbar
        search={search}
        setSearch={setSearch}
        onAdd={handleCreate}
      />

      {/* General Error */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={showForm}
        title={
          editingDepartment
            ? "Edit Department"
            : "Add New Department"
        }
        onClose={handleCancel}
      >
        <DepartmentForm
          key={
            editingDepartment?.id ??
            "new-department"
          }
          department={editingDepartment}
          onSaved={handleSaved}
          onCancel={handleCancel}
        />
      </Modal>

      {/* Table / Empty State */}
      {filteredDepartments.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={
              search
                ? "No Departments Found"
                : "No Departments Added"
            }
            description={
              search
                ? "No departments match your search."
                : "There are no departments in the system yet."
            }
            buttonText="Add Your First Department"
            onAction={() => {
              setSearch("");
              handleCreate();
            }}
          />
        </div>
      ) : (
        <>
          <DepartmentTable
            departments={filteredDepartments}
            loading={false}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <Pagination
            total={filteredDepartments.length}
            page={1}
            pageSize={10}
          />
        </>
      )}
    </MainLayout>
  );
}