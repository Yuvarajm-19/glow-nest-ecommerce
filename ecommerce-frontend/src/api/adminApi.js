import api from "./api";

export const getAdminStats = () => api.get("/admin/stats");
export const getAdminOrders = () => api.get("/admin/orders");
export const getAdminUsers = () => api.get("/admin/users");
