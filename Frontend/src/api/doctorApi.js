import api from "./axios";

export const doctorApi = {
  // Get all doctors
  getAll: () => api.get("/Doctor"),

  // Get doctor by ID
  getById: (id) => api.get(`/Doctor/${id}`),

  // Create doctor
  create: (data) => api.post("/Doctor", data),

  // Update doctor
  update: (id, data) => api.put(`/Doctor/${id}`, data),

  // Delete doctor
  delete: (id) => api.delete(`/Doctor/${id}`),

  // Search doctors
  search: (searchTerm) =>
    api.get("/Doctor", {
      params: {
        search: searchTerm,
      },
    }),
};