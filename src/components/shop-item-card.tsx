import { useState } from "react";
import type { ShopItem } from "../types";

export type ShopItemCardProps = {
  shopItem: ShopItem;
  handleAdd: (count: number) => void;
};

export default function ShopItemCard({
  shopItem: { title, price, description, category, image },
  handleAdd,
}: ShopItemCardProps) {
  const [count, setCount] = useState(1);

  const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    setCount(next > 0 ? next : 1);
  };

  return (
    <>
      <div>
        <h2>{title}</h2>
        <img src={image} />
        <div>{description}</div>
        <div>{category}</div>
        <div>{price}</div>
        <input type="number" onChange={handleCountChange} value={`${count}`} />
        <button onClick={() => handleAdd(count)}>Add to Cart</button>
      </div>
    </>
  );
}
