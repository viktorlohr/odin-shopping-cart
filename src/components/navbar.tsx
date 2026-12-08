import { Link } from "react-router";

export type NavbarProps = {
  cartCount: number;
};

export default function Navbar({ cartCount }: NavbarProps) {
  return (
    <>
      <div className="flex justify-between">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">
          <span>Cart</span>
          {cartCount > 0 && <span>{cartCount}</span>}
        </Link>
      </div>
    </>
  );
}
