import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Benefits from "@/components/home/Benefits";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import NewsletterSignup from "@/components/home/NewsletterSignup";

const products = [
  {
    id: 1,
    name: "Classic White Shirt",
    category: "Men",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600",
    label: "BESTSELLER",
  },
  {
    id: 2,
    name: "Elegant Summer Dress",
    category: "Women",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
    label: "NEW",
  },
  {
    id: 3,
    name: "Minimal Sneakers",
    category: "Shoes",
    price: 74.99,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    label: "POPULAR",
  },
  {
    id: 4,
    name: "Leather Everyday Bag",
    category: "Accessories",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    label: "TRENDING",
  },
];

const categories = [
  {
    name: "Women's Fashion",
    description: "Discover your style",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  },
  {
    name: "Men's Fashion",
    description: "Everyday essentials",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800",
  },
  {
    name: "Accessories",
    description: "Complete your look",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
  },
];

export default function Home() {
  return (
    <main>
      {/* Announcement */}
      <div className="announcement">
        Free shipping on orders over €75
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Benefits */}
      <Benefits />

      {/* Categories */}
      <Categories />

      {/* Featured Products */}
      <FeaturedProducts />

      <NewsletterSignup />

      {/* Footer */}
      {/* <footer className="footer">
        <div className="footer-content">
          <div>
            <a href="/" className="logo footer-logo">
              Shop<span>Ease.</span>
            </a>
            <p>
              Making everyday shopping simple,
              stylish and enjoyable.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/products">Shop</a>
            <a href="#categories">Categories</a>
          </div>

          <div>
            <h4>Customer Service</h4>
            <a href="#">Contact Us</a>
            <a href="#">Shipping Policy</a>
            <a href="#">Returns</a>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 ShopEase. All rights reserved.
        </div>
      </footer> */}
      <Footer />
    </main>
  );
}
