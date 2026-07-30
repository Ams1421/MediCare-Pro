import api from "./axios";

export const patientApi = {
  // Get all patients
  getAll: () => api.get("/Patients"),

  // Get patient by ID
  getById: (id) => api.get(`/Patients/${id}`),

  // Create patient
  create: (data) => api.post("/Patients", data),

  // Update patient
  update: (id, data) =>
    api.put(`/Patients/${id}`, data),

  // Delete patient
  delete: (id) =>
    api.delete(`/Patients/${id}`),

  // Search patients (Frontend filtering for now)
  search: (searchTerm) =>
    api.get("/Patients", {
      params: {
        search: searchTerm,
      },
    }),

  // Pagination (Use when backend supports it)
  getPaged: (page = 1, pageSize = 10) =>
    api.get("/Patients", {
      params: {
        page,
        pageSize,
      },
    }),
};