import api from "./axios";

export const departmentApi = {
  getAll: () => api.get("/Department"),

  getPaged: (page = 1, pageSize = 10, search = "") =>
    api.get("/Department/paged", {
      params: {
        pageNumber: page,
        pageSize,
        search,
      },
    }),

  getById: (id) => api.get(`/Department/${id}`),

  create: (department) =>
    api.post("/Department", department),

  update: (id, department) =>
    api.put(`/Department/${id}`, department),

  delete: (id) =>
    api.delete(`/Department/${id}`),
};