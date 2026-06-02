import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata = {
  title: "AirDosa — Autonomous Dosa Drone Delivery",
  description: "Get hot, crispy, delicious dosas delivered directly to your window sill by our AI-routed green drone fleet. India's premier instant aerial food startup.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${bricolage.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
