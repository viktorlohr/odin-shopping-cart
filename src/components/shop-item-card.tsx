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
      <div className="rounded-2xl shadow-xl flex flex-col p-4 gap-4 max-w-100">
        <h2 className="text-2xl">{title}</h2>
        <img className="max-h-50 max-w-50 self-center" src={image} />
        <div>
          <em>Description: </em>
          {description}
        </div>
        <div>
          <em>Category: </em>
          {category}
        </div>

        <div className="mt-auto">
          <em>Price: </em>${price.toFixed(2)}
        </div>
        <div className="flex gap-1 ">
          <div className="flex gap-2 items-center">
            <label htmlFor="qty">
              <em>Quantity: </em>
            </label>
            <input
              id="qty"
              type="number"
              onChange={handleCountChange}
              value={`${count}`}
              className="max-w-4"
            />
          </div>
          <button className="btn-primary " onClick={() => handleAdd(count)}>
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
}
