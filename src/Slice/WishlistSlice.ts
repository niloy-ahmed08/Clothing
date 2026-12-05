
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "./ProductSlice";

interface WishlistState {
  items: Product[];
}

const initialState: WishlistState = {
  items: [],
};

const WishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    // Add product to wishlist
    addToWishlist: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!existingItem) {
        state.items.push(action.payload);
      }
    },

    // Remove product from wishlist
    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Clear wishlist
    clearWishlist: (state) => {
      state.items = [];
    },

    // Toggle wishlist
    toggleWishlist: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id
        );
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  toggleWishlist,
} = WishlistSlice.actions;

export default WishlistSlice.reducer;
