import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HackOps Radar",
  description: "Hackathon opportunity operations console for H0"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
