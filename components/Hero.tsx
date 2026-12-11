import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Navbar from "./Navbar";
import { Arrow, Flower, Turns } from "./UI";
import { single, brand } from "@/data/content";
const slides = [
  {
    image: "skin",
    title: "Бережный уход",
    end: "за кожей лица",
    info: "На бесплатной консультации оценим состояние кожи и подберём подходящие процедуры.",
    label: "Записаться на консультацию",
  },
  {
    image: "care",
    title: "Уходовые",
    end: "процедуры",
    info:
      "Увлажнение, питание и восстановление. Подберём уход на встрече. " +
      single[2].price.replace("от", "От") +
      ".",
    label: "Записаться на уход",
  },
  {
    image: "serum",
    title: "Комплексный",
    end: "уход",
    info: "От диагностики до завершающего ухода с SPF. Посмотрите состав и стоимость комплексов.",
    label: "Выбрать комплекс",
  },
];
export default function Hero({
  book,
  showPackages,
}: {
  book: (title?: string) => void;
  showPackages: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = slides[index];
  function move(delta: number) {
    setIndex((i) => (i + delta + slides.length) % slides.length);
  }
  useEffect(() => {
    if (!open) return;
    function close(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        !event.target.closest("#menuToggle")
      )
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menuToggle")?.focus();
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <section
      id="home"
      className={open ? "hero opened" : "hero"}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touch.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        if (!touch.current || open) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touch.current.x,
          dy = t.clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy))
          move(dx < 0 ? 1 : -1);
      }}
    >
      <div className="frames">
        {slides.map(({ image }, i) => (
          <Image
            key={image}
            alt=""
            fill
            unoptimized
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
            className={index === i ? "current" : ""}
            src={"/beauty/" + image + ".webp"}
          />
        ))}
      </div>
      <Navbar open={open} toggle={() => setOpen(!open)} book={() => book()} />
      <div className="lead">
        <a className="author" href="#about">
          <Flower />
          Косметолог {brand.name}
        </a>
        <div aria-live="polite" className="phrase" key={index}>
          <h1>
            {current.title}
            <br />
            <em>{current.end}</em>
          </h1>
          <p>{current.info}</p>
        </div>
        <button
          className="pill light"
          id="mainCTA"
          onClick={() =>
            index === 2
              ? showPackages()
              : book(index === 1 ? single[2].title : undefined)
          }
        >
          <span>{current.label}</span>
          <Arrow />
        </button>
      </div>
      <div className="heroBase">
        <a href="#contacts" className="address">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="10" r="3" />
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          </svg>
          Москва, ул. Петровка, 20
        </a>
        <a href="#services" className="down" aria-label="К услугам и ценам">
          <Arrow />
        </a>
        <div className="slider">
          <span id="num">0{index + 1}</span>
          <span
            className="meter"
            style={{ "--n": index * 100 + "%" } as React.CSSProperties}
          />
          <span>03</span>
          <Turns id="slides" onMove={move} />
        </div>
      </div>
    </section>
  );
}
