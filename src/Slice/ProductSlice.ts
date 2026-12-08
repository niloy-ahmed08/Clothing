
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  description: string;
  sizes: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}

interface ProductState {
  products: Product[];
  wishlist: Product[];
  cart: CartItem[];
}

const initialState: ProductState = {
  products: [],
  wishlist: [],
  cart: [],
};

const ProductSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    // Products
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },

    clearProducts: (state) => {
      state.products = [];
    },

    // Wishlist
    addToWishlist: (state, action: PayloadAction<Product>) => {
      const exists = state.wishlist.some(
        (item) => item.id === action.payload.id
      );

      if (!exists) {
        state.wishlist.push(action.payload);
      }
    },

    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.wishlist = state.wishlist.filter(
        (item) => item.id !== action.payload
      );
    },

    // Cart
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const { product, quantity, size } = action.payload;

      const exists = state.cart.find(
        (item) =>
          item.product.id === product.id &&
          item.size === size
      );

      if (exists) {
        exists.quantity += quantity;
      } else {
        state.cart.push(action.payload);
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter(
        (item) => item.product.id !== action.payload
      );
    },

    increaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cart.find(
        (item) => item.product.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cart.find(
        (item) => item.product.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const {
  setProducts,
  clearProducts,
  addToWishlist,
  removeFromWishlist,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = ProductSlice.actions;

export default ProductSlice.reducer;
