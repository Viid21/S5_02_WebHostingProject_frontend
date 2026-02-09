import api from "../api/api";

export const ProjectService = {
  getMyProject: async () => {
    const res = await api.get("/projects/mine");
    return res.data;
  }
};