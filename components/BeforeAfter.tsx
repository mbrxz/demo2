import { useState } from "react";
import Image from "next/image";
import { results } from "@/data/content";
import { Arrow } from "./UI";
export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [pct, setPct] = useState(50);
  return (
    <section id="results" className="block split">
      <div>
        <h2>
          До <em>и после</em>
        </h2>
        <div
          className="resultList"
          role="group"
          aria-label="Выберите процедуру"
        >
          {results.map((name, i) => (
            <button
              key={name}
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setPct(50);
              }}
            >
              {name}
              <Arrow />
            </button>
          ))}
        </div>
        <p className="fine">
          Демонстрационные фотографии Éclat Beauty.
          <br />
          Передвигайте разделитель для сравнения.
        </p>
      </div>
      <div
        className="compare"
        style={{ "--pct": pct + "%" } as React.CSSProperties}
      >
        <Image
          id="after"
          alt={results[active] + " — после"}
          src={"/beauty/" + (active + 1) + "-after.webp"}
          fill
          unoptimized
        />
        <Image
          id="before"
          alt={results[active] + " — до"}
          src={"/beauty/" + (active + 1) + "-before.webp"}
          fill
          unoptimized
        />
        <span>До</span>
        <span>После</span>
        <div className="handle">
          <i>
            <Arrow />
            <Arrow />
          </i>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={pct}
          onChange={(e) => setPct(e.target.valueAsNumber)}
          aria-label="Доля фотографии до процедуры"
        />
      </div>
    </section>
  );
}
