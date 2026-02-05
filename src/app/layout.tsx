import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.scss";

const inter = Inter({ subsets: ["latin"] });
const caveate = Caveat({
  subsets: ["latin", "cyrillic"], // Обязательно добавляем cyrillic
  variable: "--font-romantic",
});

export const metadata: Metadata = {
  title: "Для моей Валентинки",
  description: "Сделано с любовью",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${caveate.className} ${inter.className} ${caveate.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
