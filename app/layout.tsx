import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noemi | Banking Dashboard",
  description: "Secure personal banking dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
