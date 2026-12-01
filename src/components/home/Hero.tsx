
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">NEW COLLECTION 2026</span>

        <h1>
          Find Your
          <br />
          Everyday <span>Style.</span>
        </h1>

        <p>
          Discover thoughtfully selected fashion and
          lifestyle essentials that make every day special.
        </p>

        <a href="#featured" className="primary-button">
          Shop Collection <ArrowRight size={18} />
        </a>
      </div>

      <div className="hero-image" />
    </section>
  );
}
