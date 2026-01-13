import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "./productService";

const productSlice = createSlice({
  name: "products",
  initialState: {
    allProducts: [],
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.message = "";
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.allProducts = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export default productSlice.reducer;

export const fetchAllProducts = createAsyncThunk(
  "products/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.fetchProducts();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Something went wrong while fetching products"
      );
    }
  }
);