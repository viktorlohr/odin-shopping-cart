import { addItemToCart } from "./cart";
import type { CartItem, ShopItemBase } from "./types";

describe("addItemToCart", () => {
  const item: ShopItemBase = { id: 1, title: "Foo", price: 42 };
  const otherItem: ShopItemBase = { id: 2, title: "Bar", price: 123 };
  const cartItem: CartItem = { ...item, quantity: 1 };
  const otherCartItem: CartItem = { ...otherItem, quantity: 3 };

  it("appends a new item to the array with quantity 1", () => {
    const result = addItemToCart(otherItem, [cartItem]);

    expect(result).toEqual([cartItem, { ...otherItem, quantity: 1 }]);
  });

  it("increments the quantity on an existing item", () => {
    const result = addItemToCart(item, [cartItem]);

    expect(result).toEqual([{ ...cartItem, quantity: 2 }]);
  });

  it("leaves other items untouched when incrementing", () => {
    const result = addItemToCart(item, [cartItem, otherCartItem]);

    expect(result).toEqual([{ ...cartItem, quantity: 2 }, otherCartItem]);
  });
});
