import { createBrowserRouter } from "react-router";
import Rootlayout from "./Rootlayout";
import Home from "./Pages/Home";
import Checkout from "./Pages/Checkout";
import Wishlist from "./Pages/Wishlist";
import Cart from "./Pages/Cart";
import TrendingProduct from "./Section/TrendingProduct";
import ExplorAll from "./Section/ExplorAll";



export const router =createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
       { index: true, Component: Home},
       {path:'/checkout',Component:Checkout},
      {path:'/Wishlist',Component:Wishlist},
      {path:'/cart',Component:Cart},
      {path:'/Feauture',Component:TrendingProduct},
      {path:'/allproduct',Component:ExplorAll}

    ],
  },
]);