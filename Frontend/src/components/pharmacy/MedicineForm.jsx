import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

import { pharmacyApi } from "../../api/medicineApi";

export default function MedicineForm({
  initialData,
  onSuccess,
  onCancel,
}) {
  const [suppliers, setSuppliers] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    loadSuppliers();

    if (initialData) {
      reset(initialData);
    } else {
      reset({
        name: "",
        category: "",
        manufacturer: "",
        supplierId: "",
        batchNumber: "",
        expiryDate: "",
        quantityInStock: "",
        unitPrice: "",
      });
    }
  }, [initialData, reset]);

  const loadSuppliers = async () => {
    try {
      const response = await supplierApi.getAll();

      setSuppliers(response.data);
    } catch (error) {
      console.error("Failed to load suppliers", error);
    }
  };

  const onSubmit = (data) => {
    const medicine = {
      ...data,
      quantityInStock: Number(data.quantityInStock),
      unitPrice: Number(data.unitPrice),
    };

    if (initialData) {
      onSuccess({
        ...initialData,
        ...medicine,
      });
    } else {
      onSuccess(medicine);
    }

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-2 gap-5"
    >
      {/* Medicine Name */}
      <div>
        <Input
          label="Medicine Name"
          placeholder="Enter medicine name"
          {...register("name", {
            required: "Medicine name is required",
          })}
        />

        {errors.name && (
          <p className="mt-1 text-sm text-red-500">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Category */}
      <div>
        <Input
          label="Category"
          placeholder="Medicine category"
          {...register("category", {
            required: "Category is required",
          })}
        />

        {errors.category && (
          <p className="mt-1 text-sm text-red-500">
            {errors.category.message}
          </p>
        )}
      </div>

      {/* Manufacturer */}
      <div>
        <Input
          label="Manufacturer"
          placeholder="Manufacturer"
          {...register("manufacturer", {
            required: "Manufacturer is required",
          })}
        />

        {errors.manufacturer && (
          <p className="mt-1 text-sm text-red-500">
            {errors.manufacturer.message}
          </p>
        )}
      </div>

      {/* Supplier */}
      <div>
        <Select
          label="Supplier"
          {...register("supplierId", {
            required: "Supplier is required",
          })}
        >
          <option value="">Select Supplier</option>

          {suppliers.map((supplier) => (
            <option
              key={supplier.id}
              value={supplier.id}
            >
              {supplier.name}
            </option>
          ))}
        </Select>

        {errors.supplierId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.supplierId.message}
          </p>
        )}
      </div>

      {/* Batch Number */}
      <div>
        <Input
          label="Batch Number"
          placeholder="Batch Number"
          {...register("batchNumber", {
            required: "Batch number is required",
          })}
        />

        {errors.batchNumber && (
          <p className="mt-1 text-sm text-red-500">
            {errors.batchNumber.message}
          </p>
        )}
      </div>

      {/* Expiry Date */}
      <div>
        <Input
          type="date"
          label="Expiry Date"
          {...register("expiryDate", {
            required: "Expiry date is required",
          })}
        />

        {errors.expiryDate && (
          <p className="mt-1 text-sm text-red-500">
            {errors.expiryDate.message}
          </p>
        )}
      </div>

      {/* Quantity */}
      <div>
        <Input
          type="number"
          label="Quantity"
          {...register("quantityInStock", {
            required: "Quantity is required",
          })}
        />

        {errors.quantityInStock && (
          <p className="mt-1 text-sm text-red-500">
            {errors.quantityInStock.message}
          </p>
        )}
      </div>

      {/* Unit Price */}
      <div>
        <Input
          type="number"
          step="0.01"
          label="Unit Price (£)"
          {...register("unitPrice", {
            required: "Unit price is required",
          })}
        />

        {errors.unitPrice && (
          <p className="mt-1 text-sm text-red-500">
            {errors.unitPrice.message}
          </p>
        )}
      </div>

      <div className="col-span-2 flex justify-end gap-3">
        <Button
          type="button"
          className="bg-slate-500 hover:bg-slate-600"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          {initialData ? "Update Medicine" : "Add Medicine"}
        </Button>
      </div>
    </form>
  );
}