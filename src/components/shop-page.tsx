import { useEffect, useState } from "react";
import type { ShopItem } from "../types";
import ShopItemCard from "./shop-item-card";
import { useOutletContext } from "react-router";
import type { AppContext } from "../App";
import { addItemToCart } from "../cart";

const useShopItems = () => {
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("server error");
        }
        return response.json();
      })
      .then(setShopItems)
      .catch((error) => {
        if (error.name === "AbortError") return;
        setError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return { shopItems, error, loading };
};

export default function ShopPage() {
  const { shopItems, error, loading } = useShopItems();
  const { setCartItems } = useOutletContext<AppContext>();

  const handleAdd = (item: ShopItem, count: number) => {
    setCartItems((cartItems) => addItemToCart(item, count, cartItems));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
    <>
      <h1 className="text-2xl ">Welcome to our shop!</h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
        {shopItems.map((item) => (
          <ShopItemCard
            handleAdd={(count) => handleAdd(item, count)}
            key={item.id}
            shopItem={item}
          />
        ))}
      </div>
    </>
  );
}
