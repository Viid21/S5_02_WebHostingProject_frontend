// src/services/user.service.js
import api from "../api/api";

export const UserService = {
  // ----------------------------------------------------
  // CREATE USER (ADMIN)
  // POST /user/new
  // ----------------------------------------------------
  createUser: async ({ email, password, role }) => {
    const res = await api.post("/user/new", {
      email,
      password,
      role
    });

    return res.data; // { id, email, role }
  },

  // ----------------------------------------------------
  // GET CURRENT USER
  // GET /user/me
  // ----------------------------------------------------
  getMe: async () => {
    const res = await api.get("/user/me");
    return res.data; // RetrieveUserResponse
  },

  // ----------------------------------------------------
  // GET ALL USERS (ADMIN)
  // GET /user
  // ----------------------------------------------------
  getAll: async () => {
    const res = await api.get("/user");
    return res.data; // array of RetrieveUserResponse
  },

  // ----------------------------------------------------
  // GET USER BY ID
  // GET /user/{id}
  // ----------------------------------------------------
  getById: async (id) => {
    const res = await api.get(`/user/${id}`);
    return res.data;
  },

  // ----------------------------------------------------
  // UPDATE USER
  // PUT /user/{id}
  // ----------------------------------------------------
  updateUser: async (id, { name, email, role }) => {
    const res = await api.put(`/user/${id}`, {
      name,
      email,
      role
    });

    return res.data; // UpdateUserResponse
  },

  // ----------------------------------------------------
  // UPDATE USER PASSWORD
  // PUT /user/{id}/password
  // ----------------------------------------------------
  updatePassword: async (id, { oldPassword, newPassword }) => {
    const res = await api.put(`/user/${id}/password`, {
      oldPassword,
      newPassword
    });

    return res.status === 204; // No Content
  },

  // ----------------------------------------------------
  // DELETE USER
  // DELETE /user/{id}
  // ----------------------------------------------------
  deleteUser: async (id) => {
    const res = await api.delete(`/user/${id}`);
    return res.status === 204; // No Content
  }
};