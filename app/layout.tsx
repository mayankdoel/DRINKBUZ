import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import AuthProvider from "./components/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRINKBUZZ — Track. Share. Celebrate.",
  description:
    "The social drinking companion app. Log drinks, track sessions, earn badges, compete on leaderboards, and share highlights with friends.",
  keywords: [
    "drinkbuzz",
    "social drinking",
    "drink tracker",
    "bar app",
    "leaderboard",
    "badges",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
