import type { CartItem, ShopItemBase } from "./types";

export function createNewCartItem({
  id,
  title,
  price,
}: ShopItemBase): CartItem {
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
