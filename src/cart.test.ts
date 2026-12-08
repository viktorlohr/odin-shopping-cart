import { addItemToCart, countCartItems, removeItemFromCart } from "./cart";
import type { CartItem, ShopItemBase } from "./types";

const item: ShopItemBase = { id: 1, title: "Foo", price: 42 };
const otherItem: ShopItemBase = { id: 2, title: "Bar", price: 123 };
const cartItem: CartItem = { ...item, quantity: 1 };
const otherCartItem: CartItem = { ...otherItem, quantity: 3 };

describe("addItemToCart", () => {
  it("appends a new item to the array with quantity count", () => {
    const result = addItemToCart(otherItem, 2, [cartItem]);

    expect(result).toEqual([cartItem, { ...otherItem, quantity: 2 }]);
  });

  it("increases the quantity on an existing item", () => {
    const result = addItemToCart(item, 2, [cartItem]);

    expect(result).toEqual([{ ...cartItem, quantity: 3 }]);
  });

  it("leaves other items untouched when increasing count", () => {
    const result = addItemToCart(item, 1, [cartItem, otherCartItem]);

    expect(result).toEqual([{ ...cartItem, quantity: 2 }, otherCartItem]);
  });
});

describe("removeItemFromCart", () => {
  it("removes the item if quantity = 1", () => {
    const result = removeItemFromCart(1, [cartItem]);
    expect(result).toEqual([]);
  });

  it("decrements the quantity if quantity > 1", () => {
    const result = removeItemFromCart(2, [otherCartItem]);

    expect(result).toEqual([{ ...otherCartItem, quantity: 2 }]);
  });

  it("leaves other items untouched when decrementing", () => {
    const result = removeItemFromCart(2, [cartItem, otherCartItem]);

    expect(result).toEqual([cartItem, { ...otherCartItem, quantity: 2 }]);
  });

  it("returns cart unchanged when id not found", () => {
    const result = removeItemFromCart(1, [otherCartItem]);

    expect(result).toEqual([otherCartItem]);
  });
});

describe("countCartItems", () => {
  it("should return 0 when there are no items in the cart", () => {
    const result = countCartItems([]);

    expect(result).toEqual(0);
  });

  it("should return the total amount of items in the cart", () => {
    const result = countCartItems([cartItem, otherCartItem]);

    expect(result).toEqual(4);
  });
});
