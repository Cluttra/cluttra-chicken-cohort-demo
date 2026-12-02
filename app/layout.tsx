import type { Metadata } from "next";
import "./globals.css";
import "./chart.css";
import "./logo.css";

export const metadata: Metadata = {
  title: "Cluttra Demo – Chicken Cohort Simulator",
  description: "Bilingual interactive weekly planning model for broiler, layer and breeder chicken cohorts.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/cluttra-logo.png",
    shortcut: "/cluttra-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
