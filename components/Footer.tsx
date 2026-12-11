import { brand, telegram } from "@/data/content";
import { Arrow, Brand } from "./UI";
export default function Footer({ book }: { book: () => void }) {
  return (
    <footer id="contacts">
      <div>
        <h2>
          Запись <em>и контакты</em>
        </h2>
        <p>{brand.address}</p>
        <button className="pill light" onClick={book}>
          Записаться в Telegram <Arrow />
        </button>
      </div>
      <div className="channels">
        <span aria-label="Демонстрационный номер">{brand.phone}</span>
        <a href={"mailto:" + brand.email}>{brand.email}</a>
        <div>
          <a href={telegram} target="_blank" rel="noopener noreferrer">
            Telegram <Arrow />
          </a>
        </div>
      </div>
      <div className="footline">
        <Brand />
        <span>© 2026 Éclat Beauty · Демонстрационный сайт</span>
        <a href="#home">
          Наверх <Arrow />
        </a>
      </div>
    </footer>
  );
}
