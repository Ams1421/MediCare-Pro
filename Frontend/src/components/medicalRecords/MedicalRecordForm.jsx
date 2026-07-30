import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

import { patientApi } from "../../api/patientApi";
import { doctorApi } from "../../api/doctorApi";
import { appointmentApi } from "../../api/appointmentApi";

export default function MedicalRecordForm({
  initialData,
  onSuccess,
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadDropdowns();
  }, []);

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({
        patientId: "",
        doctorId: "",
        appointmentId: "",
        diagnosis: "",
        symptoms: "",
        treatment: "",
        prescription: "",
        notes: "",
      });
    }
  }, [initialData, reset]);

  const loadDropdowns = async () => {
    try {
      const [patientsRes, doctorsRes, appointmentsRes] =
        await Promise.all([
          patientApi.getAll(),
          doctorApi.getAll(),
          appointmentApi.getAll(),
        ]);

      setPatients(patientsRes.data);
      setDoctors(doctorsRes.data);
      setAppointments(appointmentsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmit = (data) => {
    if (initialData) {
      onSuccess({
        ...initialData,
        ...data,
      });
    } else {
      onSuccess(data);
    }

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-2 gap-5"
    >
      <Select
        label="Patient"
        {...register("patientId", {
          required: true,
        })}
        options={patients.map((patient) => ({
          value: patient.id,
          label: `${patient.firstName} ${patient.lastName}`,
        }))}
      />

      <Select
        label="Doctor"
        {...register("doctorId", {
          required: true,
        })}
        options={doctors.map((doctor) => ({
          value: doctor.id,
          label: `${doctor.firstName} ${doctor.lastName}`,
        }))}
      />

      <Select
        label="Appointment"
        {...register("appointmentId", {
          required: true,
        })}
        options={appointments.map((appointment) => ({
          value: appointment.id,
          label: appointment.id,
        }))}
      />

      <Input
        label="Diagnosis"
        placeholder="Diagnosis"
        {...register("diagnosis", {
          required: true,
        })}
      />

      <Input
        label="Symptoms"
        placeholder="Symptoms"
        {...register("symptoms", {
          required: true,
        })}
      />

      <Input
        label="Treatment"
        placeholder="Treatment"
        {...register("treatment", {
          required: true,
        })}
      />

      <Input
        label="Prescription"
        placeholder="Prescription"
        {...register("prescription")}
      />

      <Input
        label="Notes"
        placeholder="Additional notes"
        {...register("notes")}
      />

      <div className="col-span-2 flex justify-end gap-3">
        <Button
          type="button"
          className="bg-slate-500 hover:bg-slate-600"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          {initialData ? "Update Record" : "Create Record"}
        </Button>
      </div>
    </form>
  );
}