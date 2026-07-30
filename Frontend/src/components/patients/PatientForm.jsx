import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

import { patientApi } from "../../api/patientApi";

export default function PatientForm({
  initialData = null,
  onSuccess,
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      phoneNumber: "",
      email: "",
      address: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        dateOfBirth: initialData.dateOfBirth
          ? initialData.dateOfBirth.substring(0, 10)
          : "",
        gender: initialData.gender || "",
        phoneNumber: initialData.phoneNumber || "",
        email: initialData.email || "",
        address: initialData.address || "",
      });
    } else {
      reset({
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        gender: "",
        phoneNumber: "",
        email: "",
        address: "",
      });
    }
  }, [initialData, reset]);

  const onSubmit = async (data) => {
    try {
      if (initialData) {
        await patientApi.update(initialData.id, data);
      } else {
        await patientApi.create(data);
      }

      reset();

      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error(err);
      alert("Unable to save patient.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-2 gap-5"
    >
      {/* First Name */}
      <div>
        <Input
          label="First Name"
          placeholder="Enter first name"
          {...register("firstName", {
            required: "First Name is required",
          })}
        />

        {errors.firstName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.firstName.message}
          </p>
        )}
      </div>

      {/* Last Name */}
      <div>
        <Input
          label="Last Name"
          placeholder="Enter last name"
          {...register("lastName", {
            required: "Last Name is required",
          })}
        />

        {errors.lastName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.lastName.message}
          </p>
        )}
      </div>

      {/* Date Of Birth */}
      <div>
        <Input
          type="date"
          label="Date of Birth"
          {...register("dateOfBirth", {
            required: "Date of Birth is required",
          })}
        />

        {errors.dateOfBirth && (
          <p className="mt-1 text-sm text-red-500">
            {errors.dateOfBirth.message}
          </p>
        )}
      </div>

      {/* Gender */}
      <div>
        <Select
          label="Gender"
          options={[
            "Male",
            "Female",
            "Other",
          ]}
          {...register("gender", {
            required: "Gender is required",
          })}
        />

        {errors.gender && (
          <p className="mt-1 text-sm text-red-500">
            {errors.gender.message}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <Input
          label="Phone Number"
          placeholder="Enter phone number"
          {...register("phoneNumber", {
            required: "Phone Number is required",
          })}
        />

        {errors.phoneNumber && (
          <p className="mt-1 text-sm text-red-500">
            {errors.phoneNumber.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <Input
          type="email"
          label="Email"
          placeholder="Enter email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email address",
            },
          })}
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>
            {/* Address */}
      <div className="col-span-2">
        <Input
          label="Address"
          placeholder="Enter address"
          {...register("address", {
            required: "Address is required",
          })}
        />

        {errors.address && (
          <p className="mt-1 text-sm text-red-500">
            {errors.address.message}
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

        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? initialData
              ? "Updating..."
              : "Saving..."
            : initialData
            ? "Update Patient"
            : "Save Patient"}
        </Button>
      </div>
    </form>
  );
}