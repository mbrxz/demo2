export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 26 26">
      <path
        d="M1 13H24M15 4l9 9-9 9"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.5"
      />
    </svg>
  );
}
export function Flower() {
  return (
    <svg
      aria-hidden="true"
      className="fl"
      viewBox="0 0 80 80"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.35"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          cx="40"
          cy="21"
          rx="8.5"
          ry="18.2"
          transform={"rotate(" + i * 30 + " 40 40)"}
        />
      ))}
    </svg>
  );
}
export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Éclat Beauty, в начало">
      ÉCLAT<small>BEAUTY</small>
    </a>
  );
}
export function Turns({
  id,
  onMove,
}: {
  id: "slides" | "comments";
  onMove: (delta: number) => void;
}) {
  const item = id === "slides" ? "слайд" : "отзыв";
  return (
    <div className="turns" id={id}>
      <button onClick={() => onMove(-1)} aria-label={"Предыдущий " + item}>
        <Arrow />
      </button>
      <button onClick={() => onMove(1)} aria-label={"Следующий " + item}>
        <Arrow />
      </button>
    </div>
  );
}
