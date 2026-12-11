import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ÉCLAT Beauty — Косметолог Елена Романова",
  description:
    "Частный косметолог в Москве. Чистки, пилинги, биоревитализация, мезотерапия. Индивидуальный подход и профессиональные препараты.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
