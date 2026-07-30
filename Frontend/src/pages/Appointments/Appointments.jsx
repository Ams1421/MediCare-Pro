import { useEffect, useMemo, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import Pagination from "../../components/common/Pagination";
import EmptyState from "../../components/common/EmptyState";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Modal from "../../components/common/Modal";

import AppointmentToolbar from "../../components/appointments/AppointmentToolbar";
import AppointmentTable from "../../components/appointments/AppointmentTable";
import AppointmentForm from "../../components/appointments/AppointmentForm";

import { appointmentApi } from "../../api/appointmentApi";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [editingAppointment, setEditingAppointment] = useState(null);

  const [appointmentToDelete, setAppointmentToDelete] = useState(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await appointmentApi.getAll();

      setAppointments(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleAddAppointment = async (appointment) => {
    try {
      await appointmentApi.create(appointment);

      fetchAppointments();

      setIsAddModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Unable to create appointment.");
    }
  };

  const handleEditAppointment = async (appointment) => {
    try {
      await appointmentApi.update(appointment.id, appointment);

      fetchAppointments();

      setEditingAppointment(null);
    } catch (err) {
      console.error(err);
      alert("Unable to update appointment.");
    }
  };

  const handleDeleteAppointment = async () => {
    try {
      await appointmentApi.delete(appointmentToDelete.id);

      fetchAppointments();

      setAppointmentToDelete(null);
    } catch (err) {
      console.error(err);
      alert("Unable to delete appointment.");
    }
  };

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const query = search.toLowerCase();

      return (
        appointment.patientName.toLowerCase().includes(query) ||
        appointment.doctorName.toLowerCase().includes(query) ||
        appointment.status.toLowerCase().includes(query) ||
        appointment.reason.toLowerCase().includes(query)
      );
    });
  }, [appointments, search]);

  if (loading) {
    return (
      <MainLayout>
        <PageHeader
          title="Appointments"
          subtitle="Manage patient appointments efficiently."
        />

        <p className="mt-10 text-center">
          Loading appointments...
        </p>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <PageHeader
          title="Appointments"
          subtitle="Manage patient appointments efficiently."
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
        title="Appointments"
        subtitle="Manage patient appointments efficiently."
      />

      <AppointmentToolbar
        onAdd={() => setIsAddModalOpen(true)}
        search={search}
        setSearch={setSearch}
      />

      {filteredAppointments.length === 0 ? (
        <EmptyState
          title="No Appointments Found"
          description="There are no appointments in the system."
          buttonText="Schedule Appointment"
          onAction={() => setIsAddModalOpen(true)}
        />
      ) : (
        <>
          <AppointmentTable
            appointments={filteredAppointments}
            onEdit={setEditingAppointment}
            onDelete={setAppointmentToDelete}
          />

          <Pagination
            total={filteredAppointments.length}
            page={1}
            pageSize={10}
          />
        </>
      )}

      <Modal
        isOpen={isAddModalOpen}
        title="Schedule Appointment"
        onClose={() => setIsAddModalOpen(false)}
      >
        <AppointmentForm
          onSuccess={handleAddAppointment}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={editingAppointment !== null}
        title="Edit Appointment"
        onClose={() => setEditingAppointment(null)}
      >
        <AppointmentForm
          initialData={editingAppointment}
          onSuccess={handleEditAppointment}
          onCancel={() => setEditingAppointment(null)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={appointmentToDelete !== null}
        title="Delete Appointment"
        message={
          appointmentToDelete
            ? `Are you sure you want to delete the appointment for ${appointmentToDelete.patientName}?`
            : ""
        }
        onCancel={() => setAppointmentToDelete(null)}
        onConfirm={handleDeleteAppointment}
      />
    </MainLayout>
  );
}