import { Outlet } from "react-router";
import Navbar from "./components/navbar";
import type { CartItem } from "./types";
import { useState } from "react";

export type AppContext = {
  cartItems: CartItem[];
};

const [cartItems] = useState([]);

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet context={{ cartItems } satisfies AppContext} />
      </main>
    </>
  );
}
