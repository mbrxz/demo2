import { faq, telegram } from "@/data/content";
import { Arrow } from "./UI";
export default function FAQ() {
  return (
    <section id="faq" className="block split">
      <div>
        <h2>
          Частые <em>вопросы</em>
        </h2>
        <a
          className="link"
          target="_blank"
          rel="noopener noreferrer"
          href={telegram}
        >
          Задать вопрос Елене <Arrow />
        </a>
      </div>
      <div>
        {faq.map(({ q, a }, i) => (
          <details
            key={q}
            id={i === 0 ? "first-visit" : undefined}
            name="questions"
          >
            <summary>
              {q}
              <i />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
