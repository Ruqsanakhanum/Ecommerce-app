
import { Truck, ShieldCheck, Headphones } from "lucide-react";
import Link from "next/link";

export default function Benefits() {
  return (
    <section className="benefits">
      <Link href="/products" className="benefit-item benefit-link">
        <Truck size={27} aria-hidden="true" />
        <div>
          <h3>Free Shipping</h3>
          <p>On orders over €75</p>
        </div>
      </Link>

      <Link href="/checkout" className="benefit-item benefit-link">
        <ShieldCheck size={27} aria-hidden="true" />
        <div>
          <h3>Secure Payment</h3>
          <p>Demo checkout; no payments are processed</p>
        </div>
      </Link>

      <details className="benefit-item benefit-support">
        <summary>
          <Headphones size={27} aria-hidden="true" />
          <div>
            <h3>Customer Support</h3>
            <p>Here to help you</p>
          </div>
        </summary>
        <p className="benefit-support-note">
          Support contact details are not available yet.
        </p>
      </details>
    </section>
  );
}
