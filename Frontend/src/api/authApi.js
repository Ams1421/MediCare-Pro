import api from "./axios";

export const authApi = {
  login: (data) =>
    api.post("/Auth/login", data),

  register: (data) =>
    api.post("/Auth/register", data),

  getCurrentUser: () =>
    api.get("/Auth/me"),

  changePassword: (data) =>
    api.post("/Auth/change-password", data),

  forgotPassword: (data) =>
    api.post("/Auth/forgot-password", data),

  resetPassword: (data) =>
    api.post("/Auth/reset-password", data),
};