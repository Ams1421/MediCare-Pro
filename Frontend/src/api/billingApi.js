import api from "./axios";

export const billingApi = {
  // Get all billing records
  getAll: () => api.get("/Billing"),

  // Get paginated billing records
  getPaged: (page = 1, pageSize = 10) =>
    api.get("/Billing/paged", {
      params: {
        pageNumber: page,
        pageSize,
      },
    }),

  // Get billing record by ID
  getById: (id) => api.get(`/Billing/${id}`),

  // Create billing record
  create: (billing) =>
    api.post("/Billing", {
      patientId: billing.patientId,
      appointmentId: billing.appointmentId,
      totalAmount: Number(billing.totalAmount),
      discount: Number(billing.discount),
      tax: Number(billing.tax),
      finalAmount: Number(billing.finalAmount),
      paymentMethod: billing.paymentMethod,
      paymentStatus: billing.paymentStatus,
      notes: billing.notes,
    }),

  // Update billing record
  update: (id, billing) =>
    api.put(`/Billing/${id}`, {
      totalAmount: Number(billing.totalAmount),
      discount: Number(billing.discount),
      tax: Number(billing.tax),
      finalAmount: Number(billing.finalAmount),
      paymentMethod: billing.paymentMethod,
      paymentStatus: billing.paymentStatus,
      notes: billing.notes,
    }),

  // Delete billing record
  delete: (id) => api.delete(`/Billing/${id}`),
};