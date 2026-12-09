import { Groceries, Home, ShoppingCart } from "lucide-react";
import { Link } from "react-router";

export type NavbarProps = {
  cartCount: number;
};

export default function Navbar({ cartCount }: NavbarProps) {
  return (
    <>
      <div className="flex justify-between mb-5">
        <Link className="flex gap-1" to="/">
          <Home /> Home
        </Link>
        <Link className="flex gap-1" to="/shop">
          <Groceries />
          Shop
        </Link>
        <Link className="flex gap-1 items-center" to="/cart">
          <ShoppingCart />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="rounded-full h-5 w-5 justify-center starting:scale-[120%] items-center inline-flex text-xs bg-sky-600 text-white p-1">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </>
  );
}
