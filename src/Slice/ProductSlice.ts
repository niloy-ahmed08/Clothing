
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

interface ProductState {
  products: Product[];
}

const initialState: ProductState = {
  products: [],
};

const ProductSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },

    clearProducts: (state) => {
      state.products = [];
    },
  },
});

export const { setProducts, clearProducts } = ProductSlice.actions;

export default ProductSlice.reducer;
