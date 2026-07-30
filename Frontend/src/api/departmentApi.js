import api from "./axios";

export const departmentApi = {
  getAll: () => api.get("/Departments"),

  getPaged: (page = 1, pageSize = 10, search = "") =>
    api.get("/Departments/paged", {
      params: {
        pageNumber: page,
        pageSize,
        search,
      },
    }),

  getById: (id) => api.get(`/Departments/${id}`),

  create: (department) => api.post("/Departments", department),

  update: (id, department) =>
    api.put(`/Departments/${id}`, department),

  delete: (id) => api.delete(`/Departments/${id}`),
};