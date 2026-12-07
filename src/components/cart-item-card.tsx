import type { CartItem } from "../types";

export type CartItemProps = {
  cartItem: CartItem;
};

export default function CartItemCard({
  cartItem: { title, price, quantity },
}: CartItemProps) {
  return (
    <>
      <div>
        <h3>{title}</h3>
        <div>{price}</div>
        <div>{quantity}</div>
        <button>Remove</button>
      </div>
    </>
  );
}
