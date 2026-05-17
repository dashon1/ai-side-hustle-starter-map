import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The AI Side Hustle Starter Map | Launch Your Profitable AI Service in 7 Days",
  description: "Pick a simple AI-powered service you can sell in 7 days. Complete guide with 10 sections, action plans, scripts, and templates for building your side income.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}