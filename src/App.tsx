import { Outlet } from "react-router";
import Navbar from "./components/navbar";
import type { CartItem } from "./types";
import { useState } from "react";

export type AppContext = {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
};

const [cartItems, setCartItems] = useState<CartItem[]>([]);

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet context={{ cartItems, setCartItems } satisfies AppContext} />
      </main>
    </>
  );
}
