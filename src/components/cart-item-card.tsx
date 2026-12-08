import { useOutletContext } from "react-router";
import type { CartItem } from "../types";
import { type AppContext } from "../App";
import { removeItemFromCart } from "../cart";

export type CartItemProps = {
  cartItem: CartItem;
};

export default function CartItemCard({
  cartItem: { id, title, price, quantity },
}: CartItemProps) {
  const { setCartItems } = useOutletContext<AppContext>();

  const handleRemove = () =>
    setCartItems((cartItems) => removeItemFromCart(id, cartItems));

  return (
    <>
      <div>
        <h3>{title}</h3>
        <div>{price}</div>
        <div>{quantity}</div>
        <button onClick={handleRemove}>Remove</button>
      </div>
    </>
  );
}
