import api from "./axios";

const appointmentApi = {
  getAll: async () => {
    const response = await api.get("/Appointment");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/Appointment/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/Appointment", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/Appointment/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/Appointment/${id}`);
    return response.data;
  },
};

export default appointmentApi;