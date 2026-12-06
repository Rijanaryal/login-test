import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Login Test",
  description: "A simple registration and login testing website.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
