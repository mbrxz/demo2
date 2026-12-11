import { useState, type RefObject } from "react";
import { offers, brand, consultation } from "@/data/content";
import { Arrow, Flower } from "./UI";
export default function Booking({
  dialog,
  initial,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  initial: string;
}) {
  const [title, setTitle] = useState(initial);
  const [copy, setCopy] = useState("Скопировать сообщение");
  const choice = offers.find((item) => item.title === title) ?? consultation;
  const draft =
    choice === consultation
      ? "Здравствуйте! Хочу записаться на первую консультацию. Какое время свободно?"
      : "Здравствуйте! Хочу записаться на услугу «" +
        title +
        "». Какое время свободно?";
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopy("Сообщение скопировано");
    } catch {
      const text = document.querySelector(".draft span");
      if (text) {
        const range = document.createRange();
        range.selectNodeContents(text);
        const selection = getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopy("Скопируйте выделенный текст");
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="bookTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="booking">
        <button
          className="close"
          aria-label="Закрыть"
          onClick={() => dialog.current?.close()}
        />
        <Flower />
        <h2 id="bookTitle">
          Запись <em>на визит</em>
        </h2>
        <label htmlFor="service">Услуга</label>
        <select
          id="service"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setCopy("Скопировать сообщение");
          }}
        >
          {offers.map((item) => (
            <option key={item.title}>{item.title}</option>
          ))}
        </select>
        <div className="cost" aria-live="polite">
          {choice.price}
        </div>
        <p>
          Откройте Telegram и отправьте боту сообщение. Услугу и время вы
          подтвердите в переписке.
        </p>
        <button className="draft" onClick={copyDraft}>
          <span>{draft}</span>
          <b aria-live="polite">{copy}</b>
        </button>
        <a
          className="pill"
          href={brand.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Перейти в Telegram <Arrow />
        </a>
        <small>{brand.address}</small>
      </div>
    </dialog>
  );
}
