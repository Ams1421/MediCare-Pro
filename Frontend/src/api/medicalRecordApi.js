import api from "./axios";

export const medicalRecordApi = {
  getAll: () =>
    api.get("/MedicalRecord"),

  getById: (id) =>
    api.get(`/MedicalRecord/${id}`),

  create: (data) =>
    api.post("/MedicalRecord", data),

  update: (id, data) =>
    api.put(`/MedicalRecord/${id}`, data),

  delete: (id) =>
    api.delete(`/MedicalRecord/${id}`),
};

export default medicalRecordApi;