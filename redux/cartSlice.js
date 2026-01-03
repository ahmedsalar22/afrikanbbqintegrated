import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: [], // Cart starts as an empty array
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      // Check if the product already exists in the cart
      const existingProduct = state.product.find(
        (item) => item._id === action.payload._id
      );
      console.log(existingProduct, "<====existingProduct");
      if (existingProduct) {
        // If it exists, increment the quantity
        existingProduct.qty += 1;
      } else {
        // If it doesn't exist, add it with a quantity of 1
        const productWithQuantity = { ...action.payload, qty: 1 };
        state.product.push(productWithQuantity);
      }
    },
    removeProduct: (state, action) => {
      // Remove the product by ID
      state.product = state.product.filter(
        (item) => item._id !== action.payload._id
      );
    },
    increment: (state, action) => {
      // Find and increment the quantity of a product
      const product = state.product.find(
        (item) => item._id === action.payload._id
      );
      if (product.quantity <= product.qty) {
        alert("item is not of stock");
      } else {
        product.qty += 1;
      }
    },
    decrement: (state, action) => {
      // Find and decrement the quantity of a product
      const product = state.product.find(
        (item) => item._id === action.payload._id
      );

      if (product && product.qty > 1) {
        product.qty -= 1; // Decrease the quantity
      }
    },
    resetCart: (state) => {
      // Clear the cart
      state.product = [];
    },
  },
});

export const { addProduct, removeProduct, increment, decrement, resetCart } =
  cartSlice.actions;
export default cartSlice.reducer;
