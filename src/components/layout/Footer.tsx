
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <Link href="/" className="logo footer-logo">
            Shop<span>Ease.</span>
          </Link>

          <p>
            Thoughtfully selected fashion and lifestyle essentials to make
            everyday shopping feel simple.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link href="/">Home</Link>
          <Link href="/products">All Products</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#featured">Featured Products</Link>
        </div>

        <div>
          <h4>Your ShopEase</h4>
          <Link href="/cart">Shopping Cart</Link>
          <Link href="/checkout">Checkout</Link>
          <p>Free shipping on orders over €75.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopEase. All rights reserved.</p>
        <p>Demo storefront. Checkout does not process payments.</p>
      </div>
    </footer>
  );
}
