import api from "./axios";

export const pharmacyApi = {
  // Get all medicines
  getAll: () => api.get("/medicine"),

  // Get medicines with pagination
  getPaged: (params) => api.get("/medicine/paged", { params }),

  // Get single medicine
  getById: (id) => api.get(`/medicine/${id}`),

  // Create medicine
  create: (medicine) => api.post("/medicine", medicine),

  // Update medicine
  update: (id, medicine) =>
    api.put(`/medicine/${id}`, medicine),

  // Delete medicine
  delete: (id) => api.delete(`/medicine/${id}`),
};