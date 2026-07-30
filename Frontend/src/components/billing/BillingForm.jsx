import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

export default function BillingForm({
  initialData,
  onSuccess,
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({
        patientId: "",
        appointmentId: "",
        totalAmount: "",
        discount: 0,
        tax: 0,
        finalAmount: "",
        paymentMethod: "Cash",
        paymentStatus: "Pending",
        notes: "",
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

      {/* Appointment ID */}
      <div>
        <Input
          label="Appointment ID"
          placeholder="Enter Appointment ID"
          {...register("appointmentId", {
            required: "Appointment ID is required",
          })}
        />

        {errors.appointmentId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.appointmentId.message}
          </p>
        )}
      </div>

      {/* Total Amount */}
      <div>
        <Input
          type="number"
          label="Total Amount (£)"
          {...register("totalAmount", {
            required: "Total amount is required",
          })}
        />

        {errors.totalAmount && (
          <p className="mt-1 text-sm text-red-500">
            {errors.totalAmount.message}
          </p>
        )}
      </div>

      {/* Discount */}
      <div>
        <Input
          type="number"
          label="Discount (£)"
          {...register("discount")}
        />
      </div>

      {/* Tax */}
      <div>
        <Input
          type="number"
          label="Tax (£)"
          {...register("tax")}
        />
      </div>

      {/* Final Amount */}
      <div>
        <Input
          type="number"
          label="Final Amount (£)"
          {...register("finalAmount", {
            required: "Final amount is required",
          })}
        />

        {errors.finalAmount && (
          <p className="mt-1 text-sm text-red-500">
            {errors.finalAmount.message}
          </p>
        )}
      </div>

      {/* Payment Method */}
      <div>
        <Select
          label="Payment Method"
          options={[
            "Cash",
            "Card",
            "UPI",
            "Insurance",
            "Bank Transfer",
          ]}
          {...register("paymentMethod")}
        />
      </div>

      {/* Payment Status */}
      <div>
        <Select
          label="Payment Status"
          options={[
            "Pending",
            "Paid",
            "Failed",
          ]}
          {...register("paymentStatus")}
        />
      </div>

      {/* Notes */}
      <div className="col-span-2">
        <Input
          label="Notes"
          placeholder="Additional notes"
          {...register("notes")}
        />
      </div>

      {/* Buttons */}
      <div className="col-span-2 flex justify-end gap-3">
        <Button
          type="button"
          className="bg-slate-500 hover:bg-slate-600"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          {initialData
            ? "Update Invoice"
            : "Create Invoice"}
        </Button>
      </div>
    </form>
  );
}