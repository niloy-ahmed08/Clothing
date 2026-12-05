import { createBrowserRouter } from "react-router";
import Rootlayout from "./Rootlayout";
import Home from "./Pages/Home";
import Checkout from "./Pages/Checkout";



export const router =createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
       { index: true, Component: Home},
       {path:'/checkout',Component:Checkout}
    ],
  },
]);