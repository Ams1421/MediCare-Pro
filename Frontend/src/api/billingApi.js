import api from "./axios";

export const billingApi = {
  // GET: api/Billing
  getAll: () =>
    api.get("/Billing"),

  // GET: api/Billing/{id}
  getById: (id) =>
    api.get(`/Billing/${id}`),

  // POST: api/Billing
  create: (data) =>
    api.post("/Billing", data),

  // PUT: api/Billing/{id}
  update: (id, data) =>
    api.put(`/Billing/${id}`, data),

  // DELETE: api/Billing/{id}
  delete: (id) =>
    api.delete(`/Billing/${id}`),
};

export default billingApi;