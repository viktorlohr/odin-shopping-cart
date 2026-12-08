import { useEffect, useState } from "react";
import { fakeItems } from "../fake-data";
import type { ShopItem } from "../types";
import ShopItemCard from "./shop-item-card";
import { useOutletContext } from "react-router";
import type { AppContext } from "../App";
import { addItemToCart } from "../cart";

export default function ShopPage() {
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);
  const { setCartItems } = useOutletContext<AppContext>();

  const handleAdd = (item: ShopItem) => {
    setCartItems((cartItems) => addItemToCart(item, cartItems));
  };

  useEffect(() => {
    // TODO: real API call
    setShopItems(fakeItems);
  }, []);

  return (
    <>
      <h1>Shop</h1>
      <div className="flex gap-4">
        {shopItems.map((item) => (
          <ShopItemCard
            handleAdd={() => handleAdd(item)}
            key={item.id}
            shopItem={item}
          />
        ))}
      </div>
    </>
  );
}
