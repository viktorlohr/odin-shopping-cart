import { useOutletContext } from "react-router";
import CartItemCard from "./cart-item-card";
import type { AppContext } from "../App";

export default function CartPage() {
  const { cartItems } = useOutletContext<AppContext>();

  return (
    <>
      <h1>Cart</h1>
      <div>
        {cartItems.map((item) => (
          <CartItemCard key={item.id} cartItem={item} />
        ))}
      </div>
    </>
  );
}
