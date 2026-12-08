import App from "./App";
import HomePage from "./components/home-page.tsx";
import ShopPage from "./components/shop-page.tsx";
import CartPage from "./components/cart-page.tsx";
import ErrorPage from "./components/error-page.tsx";
import type { RouteObject } from "react-router";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: App,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: HomePage },
      { path: "shop", Component: ShopPage },
      { path: "cart", Component: CartPage },
    ],
  },
];
