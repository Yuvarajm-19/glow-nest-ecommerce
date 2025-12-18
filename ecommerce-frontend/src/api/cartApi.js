import api from "./api";

export const addToCart = (productId, quantity = 1) => {
  return api.post("/cart/add", {
    productId,
    quantity
  });
};

export const getCart = () => api.get("/cart");
