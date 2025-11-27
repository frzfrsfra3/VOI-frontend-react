// import { api } from "./api";
import apiClient from '@/services/api';
import { Article } from "@/types/article";

export const ArticleService = {
  getAll: async (search?: string): Promise<Article[]> => {
    const res = await apiClient.get("/articles", { params: { search } });
    return res.data;
  },

  getById: async (id: number): Promise<Article> => {
    const res = await apiClient.get(`/articles/${id}`);
    return res.data;
  },

  create: async (data: FormData) => {
    const res = await apiClient.post("/articles", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  update: async (id: number, data: FormData) => {
    const res = await apiClient.post(`/articles/${id}?_method=PUT`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/articles/${id}`);
  },

  togglePublish: async (id: number) => {
    const res = await apiClient.patch(`/articles/${id}/toggle-publish`);
    return res.data;
  },
};
