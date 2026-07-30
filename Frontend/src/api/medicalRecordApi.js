import api from "./axios";

export const medicalRecordApi = {
  // Get all medical records
  getAll: () => api.get("/MedicalRecords"),

  // Get paginated medical records
  getPaged: (params) =>
    api.get("/MedicalRecords/paged", { params }),

  // Get medical record by ID
  getById: (id) =>
    api.get(`/MedicalRecords/${id}`),

  // Create medical record
  create: (medicalRecord) =>
    api.post("/MedicalRecords", medicalRecord),

  // Update medical record
  update: (id, medicalRecord) =>
    api.put(`/MedicalRecords/${id}`, medicalRecord),

  // Delete medical record
  delete: (id) =>
    api.delete(`/MedicalRecords/${id}`),
};

export default medicalRecordApi;