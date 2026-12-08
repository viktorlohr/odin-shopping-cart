export type ShopItemBase = {
  id: number;
  title: string;
  price: number;
};

export type ShopItem = ShopItemBase & {
  description: string;
  category: string;
  image: string;
};

export type CartItem = ShopItemBase & {
  quantity: number;
};
