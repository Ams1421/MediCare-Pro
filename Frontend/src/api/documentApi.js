import api from "./axios";

export const documentApi = {
  // Upload a document
  upload: ({
    file,
    category,
    patientId,
    doctorId,
  }) => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("category", category);

    if (patientId) {
      formData.append("patientId", patientId);
    }

    if (doctorId) {
      formData.append("doctorId", doctorId);
    }

    return api.post("/Document/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Get all documents
  getAll: () => api.get("/Document"),

  // Get document by ID
  getById: (id) => api.get(`/Document/${id}`),

  // Delete document
  delete: (id) => api.delete(`/Document/${id}`),
};

export default documentApi;