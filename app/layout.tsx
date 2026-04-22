import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRINKBUZZ",
  description: "Dark-themed social drinking app prototype inspired by the DRINKBUZZ PRD."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
