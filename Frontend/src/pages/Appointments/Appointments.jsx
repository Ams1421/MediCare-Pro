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

import AppointmentForm from "../../components/appointments/AppointmentForm";
import AppointmentTable from "../../components/appointments/AppointmentTable";
import AppointmentToolbar from "../../components/appointments/AppointmentToolbar";

import appointmentApi from "../../api/appointmentApi";
import { patientApi } from "../../api/patientApi";
import { doctorApi } from "../../api/doctorApi";

function extractArray(response) {
  const data = response?.data;

  // Direct array
  if (Array.isArray(data)) {
    return data;
  }

  // { value: [] }
  if (Array.isArray(data?.value)) {
    return data.value;
  }

  // { data: [] }
  if (Array.isArray(data?.data)) {
    return data.data;
  }

  // { items: [] }
  if (Array.isArray(data?.items)) {
    return data.items;
  }

  // { result: [] }
  if (Array.isArray(data?.result)) {
    return data.result;
  }

  // { results: [] }
  if (Array.isArray(data?.results)) {
    return data.results;
  }

  // { data: { items: [] } }
  if (Array.isArray(data?.data?.items)) {
    return data.data.items;
  }

  // { data: { results: [] } }
  if (Array.isArray(data?.data?.results)) {
    return data.data.results;
  }

  console.warn(
    "Unexpected API response:",
    response,
  );

  return [];
}

export default function Appointments() {
  const [appointments, setAppointments] =
    useState([]);

  const [patients, setPatients] = useState([]);

  const [doctors, setDoctors] = useState([]);

  const [selectedAppointment, setSelectedAppointment] =
    useState(null);

  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  // =====================================================
  // LOAD DATA
  // =====================================================

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [
        appointmentResponse,
        patientResponse,
        doctorResponse,
      ] = await Promise.all([
        appointmentApi.getAll(),
        patientApi.getAll(),
        doctorApi.getAll(),
      ]);

      const appointmentData =
        extractArray(appointmentResponse);

      const patientData =
        extractArray(patientResponse);

      const doctorData =
        extractArray(doctorResponse);

      setAppointments(appointmentData);
      setPatients(patientData);
      setDoctors(doctorData);
    } catch (err) {
      console.error(
        "Failed to load appointment data:",
        err,
      );

      setAppointments([]);
      setPatients([]);
      setDoctors([]);

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.title ||
          err?.response?.data?.error ||
          "Failed to load appointment data.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
  // Intentional initial data fetch.
  // loadData performs asynchronous API calls and updates component state.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  loadData();
}, [loadData]);

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredAppointments = useMemo(() => {
    if (!Array.isArray(appointments)) {
      return [];
    }

    const query = search.trim().toLowerCase();

    if (!query) {
      return appointments;
    }

    return appointments.filter(
      (appointment) => {
        const patientName =
          appointment.patientName ||
          appointment.patient?.fullName ||
          [
            appointment.patient?.firstName,
            appointment.patient?.lastName,
          ]
            .filter(Boolean)
            .join(" ") ||
          "";

        const doctorName =
          appointment.doctorName ||
          appointment.doctor?.fullName ||
          [
            appointment.doctor?.firstName,
            appointment.doctor?.lastName,
          ]
            .filter(Boolean)
            .join(" ") ||
          "";

        const departmentName =
          appointment.departmentName ||
          appointment.department?.name ||
          "";

        const appointmentDate =
          appointment.appointmentDate ||
          appointment.date ||
          "";

        const searchableFields = [
          patientName,
          doctorName,
          departmentName,
          appointmentDate,
          appointment.reason,
          appointment.symptoms,
          appointment.diagnosis,
          appointment.prescription,
          appointment.notes,
          appointment.status,
          appointment.id,
        ];

        return searchableFields.some(
          (field) =>
            String(field || "")
              .toLowerCase()
              .includes(query),
        );
      },
    );
  }, [appointments, search]);

  // =====================================================
  // CREATE
  // =====================================================

  const handleCreate = () => {
    setSelectedAppointment(null);
    setShowForm(true);
    setError("");
  };

  // =====================================================
  // EDIT
  // =====================================================

  const handleEdit = (appointment) => {
    setSelectedAppointment(appointment);
    setShowForm(true);
    setError("");
  };

  // =====================================================
  // CANCEL
  // =====================================================

  const handleCancel = () => {
    setShowForm(false);
    setSelectedAppointment(null);
    setError("");
  };

  // =====================================================
  // CREATE / UPDATE
  // =====================================================

  const handleSubmit = async (data) => {
    try {
      setSaving(true);
      setError("");

      if (selectedAppointment) {
        await appointmentApi.update(
          selectedAppointment.id,
          data,
        );

        alert(
          "Appointment updated successfully.",
        );
      } else {
        await appointmentApi.create(data);

        alert(
          "Appointment created successfully.",
        );
      }

      setShowForm(false);
      setSelectedAppointment(null);

      await loadData();
    } catch (err) {
      console.error(
        "Appointment save failed:",
        err,
      );

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.title ||
          err?.response?.data?.error ||
          "Failed to save appointment.",
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = async (appointment) => {
    if (!appointment?.id) {
      return;
    }

    const patientName =
      appointment.patientName ||
      appointment.patient?.fullName ||
      "this patient";

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the appointment for ${patientName}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await appointmentApi.delete(
        appointment.id,
      );

      alert(
        "Appointment deleted successfully.",
      );

      await loadData();
    } catch (err) {
      console.error(
        "Appointment delete failed:",
        err,
      );

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.title ||
          err?.response?.data?.error ||
          "Failed to delete appointment.",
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
          title="Appointments"
          subtitle="Manage patient appointments, doctors, schedules and status."
        />

        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-sm">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

            <p className="text-sm font-medium text-slate-600">
              Loading appointments...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <MainLayout>
      <PageHeader
        title="Appointments"
        subtitle="Manage patient appointments, doctors, schedules and status."
      />

      {/* General Error */}
      {error && (
        <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {/* Search + New Appointment */}
      <AppointmentToolbar
        search={search}
        setSearch={setSearch}
        onCreate={handleCreate}
      />

      {/* Create / Edit Modal */}
      <Modal
        isOpen={showForm}
        title={
          selectedAppointment
            ? "Edit Appointment"
            : "New Appointment"
        }
        onClose={handleCancel}
      >
        <AppointmentForm
          key={
            selectedAppointment?.id ||
            "new-appointment"
          }
          appointment={
            selectedAppointment
          }
          patients={patients}
          doctors={doctors}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={saving}
        />
      </Modal>

      {/* Appointment Table */}
      {filteredAppointments.length === 0 ? (
        <EmptyState
          title={
            search.trim()
              ? "No Appointments Found"
              : "No Appointments Found"
          }
          description={
            search.trim()
              ? "No appointments match your search."
              : "There are no appointments in the system yet."
          }
          buttonText="Add Your First Appointment"
          onAction={() => {
            setSearch("");
            handleCreate();
          }}
        />
      ) : (
        <>
          <AppointmentTable
            appointments={
              filteredAppointments
            }
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <Pagination
            total={
              filteredAppointments.length
            }
            page={1}
            pageSize={10}
          />
        </>
      )}
    </MainLayout>
  );
}