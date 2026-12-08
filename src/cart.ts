import type { CartItem, ShopItemBase } from "./types";

function createNewCartItem({ id, title, price }: ShopItemBase): CartItem {
  return {
    id,
    title,
    price,
    quantity: 1,
  };
}

export function addItemToCart(
  shopItem: ShopItemBase,
  cartItems: CartItem[],
): CartItem[] {
  if (!cartItems.some((item) => item.id === shopItem.id)) {
    return [...cartItems, createNewCartItem(shopItem)];
  }

  return cartItems.map((item) =>
    item.id === shopItem.id ? { ...item, quantity: item.quantity + 1 } : item,
  );
}

export function removeItemFromCart(
  id: number,
  cartItems: CartItem[],
): CartItem[] {
  return cartItems
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
    )
    .filter((item) => item.quantity > 0);
}

export function countCartItems(cartItems: CartItem[]): number {
  return cartItems.reduce((acc, item) => item.quantity + acc, 0);
}
