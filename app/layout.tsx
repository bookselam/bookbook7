import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peace Book · Editorial Studio",
  description: "Peace Book editorial administration dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
