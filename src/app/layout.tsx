import type { Metadata } from "next";
import { Instrument_Sans, Outfit } from "next/font/google";
import { ThemeProvider } from "../context/ThemeContext";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Chronowall — Interactive Planning Calendar",
  description:
    "A premium, interactive wall calendar for modern planning. Select date ranges, attach notes, and visualize your schedule with a refined, responsive experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="antialiased font-sans">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
