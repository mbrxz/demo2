import { useState } from "react";
import { reviews } from "@/data/content";
import { Flower, Turns } from "./UI";
export default function Reviews() {
  const [idx, setIdx] = useState(0);
  const quote = reviews[idx];
  return (
    <section id="reviews" className="block">
      <Flower />
      <h2>Отзывы</h2>
      <div className="quote" aria-live="polite" key={idx}>
        <blockquote>«{quote.text}»</blockquote>
        <p>
          {quote.author} · {quote.service}
        </p>
      </div>
      <Turns
        id="comments"
        onMove={(delta) =>
          setIdx((i) => (i + delta + reviews.length) % reviews.length)
        }
      />
    </section>
  );
}
