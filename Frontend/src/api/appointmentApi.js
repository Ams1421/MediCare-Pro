import api from "./axios";

export const appointmentApi = {
  // Get all appointments
  getAll: () => api.get("/Appointments"),

  // Get paginated appointments
  getPaged: (params) =>
    api.get("/Appointments/paged", {
      params,
    }),

  // Get appointment by Id
  getById: (id) => api.get(`/Appointments/${id}`),

  // Create new appointment
  create: (data) => api.post("/Appointments", data),

  // Update appointment
  update: (id, data) =>
    api.put(`/Appointments/${id}`, data),

  // Delete appointment
  delete: (id) =>
    api.delete(`/Appointments/${id}`),
};