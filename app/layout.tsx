import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TabNews | Em construção",
  description:
    "Estamos reconstruindo o TabNews, um lugar para conteúdos de tecnologia com valor concreto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
