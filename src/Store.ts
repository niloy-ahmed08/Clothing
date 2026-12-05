
import { configureStore } from "@reduxjs/toolkit";

import ProductReducer from "./Slice/ProductSlice";
import CartReducer from "./Slice/CartSlice";
import WishlistReducer from "./Slice/WishlistSlice";

const loadState = () => {
  try {
    const savedState = localStorage.getItem("ecommerceState");

    if (savedState) {
      const parsedState = JSON.parse(savedState);

      return {
        cart: parsedState.cart,
        wishlist: parsedState.wishlist,
      };
    }
  } catch (error) {
    console.error("Failed to load state:", error);
  }

  return undefined;
};

export const store = configureStore({
  reducer: {
    products: ProductReducer,
    cart: CartReducer,
    wishlist: WishlistReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  try {
    const state = store.getState();

    localStorage.setItem(
      "ecommerceState",
      JSON.stringify({
        cart: state.cart,
        wishlist: state.wishlist,
      })
    );
  } catch (error) {
    console.error("Failed to save state:", error);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
