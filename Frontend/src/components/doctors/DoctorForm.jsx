import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import Button from "../common/Button";
import Input from "../common/Input";
import Select from "../common/Select";

import { departmentApi } from "../../api/departmentApi";

export default function DoctorForm({
  initialData,
  onSuccess,
  onCancel,
}) {
  const [departments, setDepartments] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      specialization: "",
      qualification: "",
      experienceYears: "",
      consultationFee: "",
      departmentId: "",
    },
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  useEffect(() => {
    if (initialData) {
      reset({
        firstName: initialData.firstName,
        lastName: initialData.lastName,
        email: initialData.email,
        phoneNumber: initialData.phoneNumber,
        specialization: initialData.specialization,
        qualification: initialData.qualification,
        experienceYears: initialData.experienceYears,
        consultationFee: initialData.consultationFee,
        departmentId: initialData.departmentId,
      });
    }
  }, [initialData, reset]);

  const loadDepartments = async () => {
    try {
      const response = await departmentApi.getAll();
      setDepartments(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmit = (data) => {
    data.experienceYears = Number(data.experienceYears);
    data.consultationFee = Number(data.consultationFee);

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
      <div>
        <Input
          label="First Name"
          placeholder="Enter first name"
          {...register("firstName", {
            required: "First name is required",
          })}
        />

        {errors.firstName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.firstName.message}
          </p>
        )}
      </div>

      <div>
        <Input
          label="Last Name"
          placeholder="Enter last name"
          {...register("lastName", {
            required: "Last name is required",
          })}
        />

        {errors.lastName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.lastName.message}
          </p>
        )}
      </div>

      <div>
        <Input
          label="Email"
          type="email"
          placeholder="doctor@email.com"
          {...register("email", {
            required: "Email is required",
          })}
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <Input
          label="Phone Number"
          placeholder="Enter phone number"
          {...register("phoneNumber", {
            required: "Phone number is required",
          })}
        />

        {errors.phoneNumber && (
          <p className="mt-1 text-sm text-red-500">
            {errors.phoneNumber.message}
          </p>
        )}
      </div>

      <div>
        <Input
          label="Specialization"
          placeholder="Cardiologist"
          {...register("specialization", {
            required: "Specialization is required",
          })}
        />

        {errors.specialization && (
          <p className="mt-1 text-sm text-red-500">
            {errors.specialization.message}
          </p>
        )}
      </div>

      <div>
        <Input
          label="Qualification"
          placeholder="MBBS, MD"
          {...register("qualification", {
            required: "Qualification is required",
          })}
        />

        {errors.qualification && (
          <p className="mt-1 text-sm text-red-500">
            {errors.qualification.message}
          </p>
        )}
      </div>

      <div>
        <Input
          label="Experience (Years)"
          type="number"
          {...register("experienceYears", {
            required: "Experience is required",
          })}
        />

        {errors.experienceYears && (
          <p className="mt-1 text-sm text-red-500">
            {errors.experienceYears.message}
          </p>
        )}
      </div>

      <div>
        <Input
          label="Consultation Fee"
          type="number"
          {...register("consultationFee", {
            required: "Consultation fee is required",
          })}
        />

        {errors.consultationFee && (
          <p className="mt-1 text-sm text-red-500">
            {errors.consultationFee.message}
          </p>
        )}
      </div>

      <div className="col-span-2">
        <label className="mb-2 block text-sm font-medium">
          Department
        </label>

        <select
          className="w-full rounded-xl border border-slate-300 px-4 py-3"
          {...register("departmentId", {
            required: "Department is required",
          })}
        >
          <option value="">Select Department</option>

          {departments.map((department) => (
            <option
              key={department.id}
              value={department.id}
            >
              {department.name}
            </option>
          ))}
        </select>

        {errors.departmentId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.departmentId.message}
          </p>
        )}
      </div>

      <div className="col-span-2 flex justify-end gap-3">
        <Button
          type="button"
          onClick={onCancel}
          className="bg-slate-500 hover:bg-slate-600"
        >
          Cancel
        </Button>

        <Button type="submit">
          {initialData ? "Update Doctor" : "Save Doctor"}
        </Button>
      </div>
    </form>
  );
}