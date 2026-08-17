import api from "./axios";

export const medicineApi = {
  // GET: api/Medicine
  getAll: () =>
    api.get("/Medicine"),

  // GET: api/Medicine/{id}
  getById: (id) =>
    api.get(`/Medicine/${id}`),

  // POST: api/Medicine
  create: (data) =>
    api.post("/Medicine", data),

  // PUT: api/Medicine/{id}
  update: (id, data) =>
    api.put(`/Medicine/${id}`, data),

  // DELETE: api/Medicine/{id}
  delete: (id) =>
    api.delete(`/Medicine/${id}`),
};

export default medicineApi;