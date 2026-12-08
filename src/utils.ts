import type { ShopItem } from "./types";

export function parseShopToCartItem({ id, title, price }: ShopItem) {
  return {
    id,
    title,
    price,
    quantity: 0,
  };
}
