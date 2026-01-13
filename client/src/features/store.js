import { configureStore } from "@reduxjs/toolkit";
import auth from "./auth/authSlice";
import products from "./product/productSlice";
import cart from "./cart/cartSlice";

const store = configureStore({
  reducer: {
    auth: auth,
    products: products,
    cart: cart,
  },
});

export default store;