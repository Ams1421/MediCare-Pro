import api from "./axios";

export const patientApi = {
  // GET: api/Patient
  getAll: () => api.get("/Patient"),

  // GET: api/Patient/{id}
  getById: (id) => api.get(`/Patient/${id}`),

  // POST: api/Patient
  create: (data) => api.post("/Patient", data),

  // PUT: api/Patient/{id}
  update: (id, data) =>
    api.put(`/Patient/${id}`, data),

  // DELETE: api/Patient/{id}
  delete: (id) =>
    api.delete(`/Patient/${id}`),

  // Search
  search: (searchTerm) =>
    api.get("/Patient", {
      params: {
        search: searchTerm,
      },
    }),

  // Pagination
  getPaged: (page = 1, pageSize = 10) =>
    api.get("/Patient", {
      params: {
        page,
        pageSize,
      },
    }),
};