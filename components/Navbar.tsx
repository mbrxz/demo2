import { Arrow, Brand } from "./UI";
const links = [
  ["services", "Услуги и цены"],
  ["about", "О Елене"],
  ["results", "До и после"],
  ["reviews", "Отзывы"],
  ["contacts", "Контакты"],
  ["faq", "Вопросы"],
];
export default function Navbar({
  open,
  toggle,
  book,
}: {
  open: boolean;
  toggle: () => void;
  book: () => void;
}) {
  const items = links.map(([id, text]) => (
    <a key={id} href={"#" + id}>
      {text}
    </a>
  ));
  return (
    <>
      <header>
        <nav>{items.slice(0, 3)}</nav>
        <button
          id="menuToggle"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={toggle}
        >
          <span />
        </button>
        <Brand />
        <nav>
          {items.slice(3, 5)}
          <button className="pill" onClick={book}>
            Записаться <Arrow />
          </button>
        </nav>
      </header>
      <div id="menu" hidden={!open}>
        {items}
      </div>
    </>
  );
}
