import api from "./axios";

export const doctorApi = {
  getAll: () => api.get("/Doctors"),

  getPaged: (page = 1, pageSize = 10, search = "") =>
    api.get("/Doctors/paged", {
      params: {
        pageNumber: page,
        pageSize,
        search,
      },
    }),

  getById: (id) => api.get(`/Doctors/${id}`),

  create: (doctor) => api.post("/Doctors", doctor),

  update: (id, doctor) => api.put(`/Doctors/${id}`, doctor),

  delete: (id) => api.delete(`/Doctors/${id}`),
};