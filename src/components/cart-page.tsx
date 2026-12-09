import { useOutletContext } from "react-router";
import CartItemCard from "./cart-item-card";
import type { AppContext } from "../App";

export default function CartPage() {
  const { cartItems } = useOutletContext<AppContext>();

  return (
    <>
      <h1 className="text-2xl mt-5">
        {cartItems.length !== 0 ? (
          <span>Your cart contains the following items:</span>
        ) : (
          <span>
            It looks like there is nothing in your cart yet! Visit the shop to
            add something!
          </span>
        )}
      </h1>
      <div>
        {cartItems.map((item) => (
          <CartItemCard key={item.id} cartItem={item} />
        ))}
      </div>
    </>
  );
}
