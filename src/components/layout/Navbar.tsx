
import Link from "next/link";
import { Menu } from "lucide-react";
import AccountMenu from "@/components/layout/AccountMenu";
import CartIcon from "@/components/layout/CartIcon";
import ProductSearch from "@/components/layout/ProductSearch";
import WishlistIcon from "@/components/layout/WishlistIcon";

export default function Navbar() {
  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <Link href="/" className="logo">
            Shop<span>Ease.</span>
          </Link>

          <nav className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/products">Shop</Link>
            <Link href="/#categories">Categories</Link>
            <Link href="/#featured">Featured</Link>
          </nav>

          <div className="nav-actions">
            <ProductSearch />

            <AccountMenu />

            <WishlistIcon />

            <CartIcon />

            <button className="mobile-menu" aria-label="Open menu">
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
