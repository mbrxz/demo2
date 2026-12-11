import Image from "next/image";
import { single, packs } from "@/data/content";
import { Arrow } from "./UI";
const lists = [
  { id: "single", label: "Процедуры", items: single },
  { id: "packs", label: "Комплексы", items: packs },
];
export default function Services({
  book,
  tab,
  setTab,
}: {
  book: (title: string) => void;
  tab: string;
  setTab: (id: string) => void;
}) {
  return (
    <section className="block split" id="services">
      <div className="intro">
        <h2>
          Услуги <em>и цены</em>
        </h2>
        <p>
          Первую встречу начнём с диагностики кожи. Это бесплатно и занимает
          15–20 минут.
        </p>
        <div className="still">
          <Image
            src="/beauty/serum.webp"
            alt="Капля сыворотки над флаконом"
            width={1672}
            height={941}
            unoptimized
          />
        </div>
      </div>
      <div className="catalog">
        <div className="tabs">
          {lists.map(({ id, label }) => (
            <button
              key={id}
              className={tab === id ? "active" : ""}
              aria-pressed={tab === id}
              aria-controls={id}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        {lists.map(({ id, items }) => (
          <div key={id} id={id} hidden={tab !== id}>
            {items.map(({ title, price, description }) => (
              <details key={title} name="price">
                <summary>
                  <span>{title}</span>
                  <b>{price}</b>
                  <i />
                </summary>
                <div>
                  <p>{description}</p>
                  <button className="link" onClick={() => book(title)}>
                    Записаться <Arrow />
                  </button>
                </div>
              </details>
            ))}
          </div>
        ))}
        <p className="fine">
          Итоговую стоимость согласуем до начала процедуры.
        </p>
      </div>
    </section>
  );
}
