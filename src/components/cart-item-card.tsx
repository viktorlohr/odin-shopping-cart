import { useOutletContext } from "react-router";
import type { CartItem } from "../types";
import { type AppContext } from "../App";
import { removeItemFromCart } from "../cart";
import { Trash } from "lucide-react";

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
      <div className="flex flex-col mx-auto rounded-xl shadow-xl gap-4 p-5 ">
        <h3 className="text-xl">{title}</h3>
        <div className="flex flex-row gap-5">
          <div>
            <em>Price per item:</em> ${price.toFixed(2)}
          </div>
          <div>
            <em>Quantity: </em>
            {quantity}
          </div>
          <button
            className="flex  gap-1 btn-primary bg-red-600"
            onClick={handleRemove}
          >
            <Trash />
            Remove
          </button>
        </div>
      </div>
    </>
  );
}
