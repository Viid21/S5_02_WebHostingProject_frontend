import api from "../api/api";

export const FormService = {
  getMyForm: async () => {
    const res = await api.get("/forms/mine");
    return res.data;
  }
};