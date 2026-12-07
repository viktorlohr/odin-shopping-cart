import type { ShopItem } from "./types";

export const fakeItems: ShopItem[] = [
  {
    id: 1,
    title: "foo",
    price: 42.5,
    description: "I describe foo",
    category: "clothing",
    image: "https://placehold.co/600x400",
  },
  {
    id: 1,
    title: "bar",
    price: 12.3,
    description: "I describe bar",
    category: "food",
    image: "https://placehold.co/600x400",
  },
];
