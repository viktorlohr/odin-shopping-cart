import type { ShopItem } from "../types";

export type ShopItemCardProps = {
  shopItem: ShopItem;
  handleAdd: () => void;
};

export default function ShopItemCard({
  shopItem: { title, price, description, category, image },
  handleAdd,
}: ShopItemCardProps) {
  return (
    <>
      <div>
        <h2>{title}</h2>
        <img src={image} />
        <div>{description}</div>
        <div>{category}</div>
        <div>{price}</div>
        <button onClick={handleAdd}>Add to Cart</button>
      </div>
    </>
  );
}
