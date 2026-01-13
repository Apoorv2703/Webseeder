import axios from "axios";

const fetchProducts = async () => {
  try {
    const response = await axios.get("/api/products/seed");
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Something went wrong while fetching products"
    );
  }
};

export const authService = { fetchProducts };