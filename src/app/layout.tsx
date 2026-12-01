import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "Hailegebriel Samuel | Full-Stack Developer & AI Engineer",
  description:
    "Explore Hailegebriel Samuel’s web applications, Telegram bots, and AI systems, built in Addis Ababa.",
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
