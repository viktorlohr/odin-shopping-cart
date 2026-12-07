import { useEffect, useState } from "react";
import { fakeItems } from "../fake-data";
import type { ShopItem } from "../types";
import ShopItemCard from "./shop-item-card";

export default function Shop() {
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);

  useEffect(() => {
    // TODO: real API call
    setShopItems(fakeItems);
  });

  return (
    <>
      <h1>Shop</h1>
      <div className="flex gap-4">
        {shopItems.map((item) => (
          <ShopItemCard key={item.id} shopItem={item} />
        ))}
      </div>
    </>
  );
}
