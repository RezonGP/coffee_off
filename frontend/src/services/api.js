import axiosClient from "./axiosClient";

export const productApi = {
  getAll: (params = {}) => axiosClient.get("/products", { params }),
  getById: (id) => axiosClient.get(`/products/${id}`),
  create: (data) => axiosClient.post("/products", data),
  update: (id, data) => axiosClient.put(`/products/${id}`, data),
  delete: (id) => axiosClient.delete(`/products/${id}`),
};

export const authApi = {
  login: (credentials) => axiosClient.post("/auth/login", credentials),
};

export const uploadApi = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return axiosClient.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export const statsApi = {
  getStats: () => axiosClient.get("/stats"),
};

export const orderApi = {
  create: (data) => axiosClient.post("/orders", data),
  getAll: () => axiosClient.get("/orders"),
};
