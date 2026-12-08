import { Outlet } from "react-router";
import Navbar from "./components/navbar";
import type { CartItem } from "./types";
import { useState } from "react";
import { countCartItems } from "./cart";

export type AppContext = {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const cartCount = countCartItems(cartItems);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main>
        <Outlet context={{ cartItems, setCartItems } satisfies AppContext} />
      </main>
    </>
  );
}
