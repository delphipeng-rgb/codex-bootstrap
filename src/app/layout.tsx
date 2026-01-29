import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "recipe-web",
  description: "Minimal recipe MVP"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="mx-auto max-w-4xl px-4 py-8">{children}</div>
      </body>
    </html>
  );
}
