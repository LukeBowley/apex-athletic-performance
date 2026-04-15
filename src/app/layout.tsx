import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "APEX Athletic Performance",
  description:
    "Athlete readiness platform with wearable integrations, training, and AI insights.",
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
