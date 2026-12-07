export type ShopItem = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
};
