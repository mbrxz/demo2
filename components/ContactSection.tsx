import { brand } from "@/data/content";

const contactDetails = [
  { label: "Телефон", value: brand.phone, href: `tel:${brand.phone.replace(/[^+\d]/g, "")}` },
  { label: "Telegram", value: brand.telegram, href: `https://t.me/${brand.telegram.slice(1)}` },
  { label: "WhatsApp", value: brand.whatsapp, href: `https://wa.me/${brand.whatsapp.replace(/\D/g, "")}` },
  { label: "Email", value: brand.email, href: `mailto:${brand.email}` },
  { label: "Адрес", value: brand.address },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="booking-title"
      className="scroll-mt-24 bg-[var(--bg-primary)] px-6 py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-20">
        <div className="border-t-2 border-t-[var(--accent-gold)] bg-[var(--bg-secondary)] px-6 py-9 sm:px-10 lg:col-start-2 lg:row-start-1">
          <h2
            id="booking-title"
            className="max-w-sm text-[clamp(2.25rem,4.2vw,3.25rem)] leading-[1.02] font-normal"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Для записи напишите нам в Telegram
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Напишите, на какую услугу хотите прийти.
          </p>
          <a
            href={brand.bookingUrl}
            className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[var(--text-primary)] px-6 py-3 text-center text-sm font-medium text-[var(--bg-primary)] hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)] sm:w-auto"
          >
            Записаться в Telegram
            <span aria-hidden="true" className="text-lg leading-none text-[var(--accent-gold)]">↗</span>
          </a>
        </div>
        <div className="lg:col-start-1 lg:row-start-1">
          <h2
            className="mb-5 text-3xl leading-none"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Контакты
          </h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
            {contactDetails.map(({ label, value, href }) => (
              <div key={label} className={href ? "min-w-0" : "col-span-2"}>
                <dt className="mb-1 text-xs text-[var(--text-secondary)]">{label}</dt>
                <dd className="break-words leading-relaxed">
                  {href ? (
                    <a className="underline-offset-4 hover:underline focus-visible:underline" href={href}>
                      {value}
                    </a>
                  ) : value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
