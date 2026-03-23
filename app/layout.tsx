import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "360airo Help Center",
  description: "Guides, documentation and best practices for 360airo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
