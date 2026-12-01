
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    name: "Women's Fashion",
    description: "Discover your style",
    href: "/products?category=Women",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  },
  {
    name: "Men's Fashion",
    description: "Everyday essentials",
    href: "/products?category=Men",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800",
  },
  {
    name: "Shoes",
    description: "Find your everyday pair",
    href: "/products?category=Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  },
  {
    name: "Accessories",
    description: "Complete your look",
    href: "/products?category=Accessories",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
  },
];

export default function Categories() {
  return (
    <section className="section" id="categories">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE OUR STORE</span>
          <h2>Shop by Category</h2>
        </div>

        <Link href="/products" className="text-link">
          View all <ArrowRight size={17} />
        </Link>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            href={category.href}
            className="category-card"
            key={category.name}
            style={{
              backgroundImage: `url(${category.image})`,
            }}
          >
            <div className="category-overlay">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <span>
                Explore <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
