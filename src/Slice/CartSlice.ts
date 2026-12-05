
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "./ProductSlice";

export interface CartItem extends Product {
  quantity: number;
  size: string;
}

interface CartState {
  items: CartItem[];
}

interface AddToCartPayload {
  product: Product;
  quantity: number;
  size: string;
}

interface CartActionPayload {
  id: number;
  size: string;
}

const initialState: CartState = {
  items: [],
};

const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { product, quantity, size } = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id && item.size === size
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
          size,
        });
      }
    },

    removeFromCart: (state, action: PayloadAction<CartActionPayload>) => {
      state.items = state.items.filter(
        (item) =>
          !(item.id === action.payload.id && item.size === action.payload.size)
      );
    },

    increaseQuantity: (state, action: PayloadAction<CartActionPayload>) => {
      const item = state.items.find(
        (item) =>
          item.id === action.payload.id && item.size === action.payload.size
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action: PayloadAction<CartActionPayload>) => {
      const item = state.items.find(
        (item) =>
          item.id === action.payload.id && item.size === action.payload.size
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = CartSlice.actions;

export default CartSlice.reducer;
