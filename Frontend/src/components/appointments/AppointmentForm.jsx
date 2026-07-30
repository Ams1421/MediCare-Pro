import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Input from "../common/Input";
import Button from "../common/Button";

export default function AppointmentForm({
  initialData,
  onSuccess,
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      patientId: "",
      doctorId: "",
      appointmentDate: "",
      reason: "",
      status: "Scheduled",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        patientId: initialData.patientId || "",
        doctorId: initialData.doctorId || "",
        appointmentDate:
          initialData.appointmentDate?.substring(0, 16) || "",
        reason: initialData.reason || "",
        status: initialData.status || "Scheduled",
      });
    } else {
      reset({
        patientId: "",
        doctorId: "",
        appointmentDate: "",
        reason: "",
        status: "Scheduled",
      });
    }
  }, [initialData, reset]);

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
      {/* Patient ID */}
      <div>
        <Input
          label="Patient ID"
          placeholder="Enter Patient ID"
          {...register("patientId", {
            required: "Patient ID is required",
          })}
        />

        {errors.patientId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.patientId.message}
          </p>
        )}
      </div>

      {/* Doctor ID */}
      <div>
        <Input
          label="Doctor ID"
          placeholder="Enter Doctor ID"
          {...register("doctorId", {
            required: "Doctor ID is required",
          })}
        />

        {errors.doctorId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.doctorId.message}
          </p>
        )}
      </div>

      {/* Appointment Date */}
      <div>
        <Input
          type="datetime-local"
          label="Appointment Date & Time"
          {...register("appointmentDate", {
            required: "Appointment date is required",
          })}
        />

        {errors.appointmentDate && (
          <p className="mt-1 text-sm text-red-500">
            {errors.appointmentDate.message}
          </p>
        )}
      </div>

      {/* Status */}
      <div>
        <Input
          label="Status"
          placeholder="Scheduled"
          {...register("status")}
        />
      </div>

      {/* Reason */}
      <div className="col-span-2">
        <Input
          label="Reason"
          placeholder="Reason for appointment"
          {...register("reason", {
            required: "Reason is required",
          })}
        />

        {errors.reason && (
          <p className="mt-1 text-sm text-red-500">
            {errors.reason.message}
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="col-span-2 flex justify-end gap-3">
        <Button
          type="button"
          onClick={onCancel}
          className="bg-slate-500 hover:bg-slate-600"
        >
          Cancel
        </Button>

        <Button type="submit">
          {initialData
            ? "Update Appointment"
            : "Book Appointment"}
        </Button>
      </div>
    </form>
  );
}