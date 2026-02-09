// src/services/auth.service.js
import api from "../api/api";

export const AuthService = {
  // ------------------------------
  // REGISTER
  // POST /auth/register
  // ------------------------------
  register: async ({ email, password }) => {
    const res = await api.post("/auth/register", {
      email,
      password
    });

    return res.data; // { accessToken, refreshToken }
  },

  // ------------------------------
  // LOGIN
  // POST /auth/login
  // ------------------------------
  login: async (email, password) => {
    const res = await api.post("/auth/login", {
      email,
      password
    });

    return res.data; // { accessToken, refreshToken }
  },

  // ------------------------------
  // REFRESH TOKEN
  // POST /auth/refresh
  // (tu backend NO recibe body, usa SecurityContext)
  // ------------------------------
  refresh: async () => {
    const res = await api.post("/auth/refresh");
    return res.data; // { accessToken }
  },

  // ------------------------------
  // VALIDATE TOKEN
  // GET /auth/validate
  // ------------------------------
  validate: async () => {
    const res = await api.get("/auth/validate");
    return res.status === 200;
  },

  // ------------------------------
  // LOGOUT
  // ------------------------------
  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }
};