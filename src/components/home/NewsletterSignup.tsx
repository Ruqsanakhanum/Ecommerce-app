"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-heading">
      <div className="newsletter-content">
        <div className="newsletter-copy">
          <span className="eyebrow">STAY IN THE LOOP</span>
          <h2 id="newsletter-heading">A little ShopEase in your inbox.</h2>
          <p>
            Get the latest on new arrivals, thoughtful finds, and occasional
            special offers.
          </p>
        </div>

        <div className="newsletter-signup">
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <label htmlFor="newsletter-email">Email address</label>
            <div className="newsletter-input-row">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                onChange={() => setSubmitted(false)}
              />
              <button type="submit">Join the list</button>
            </div>
          </form>

          <p className="newsletter-note">
            Newsletter signup is a demo for now. Your email won&apos;t be saved
            or sent.
          </p>

          {submitted && (
            <p className="newsletter-status" role="status" aria-live="polite">
              Thanks for your interest! A mailing list hasn&apos;t been connected
              yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
