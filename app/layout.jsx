import "./globals.css";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "WashPilot — Booking & Billing Software for Car Wash Businesses",
  description:
    "Take bookings, assign staff to bays, collect payments and raise GST invoices from one app. WashPilot runs the whole car wash, from the counter to the cash book.",
  keywords: [
    "car wash software",
    "car wash billing software",
    "car wash booking app",
    "GST invoice software",
    "detailing studio management",
  ],
  openGraph: {
    title: "WashPilot — Booking & Billing Software for Car Wash Businesses",
    description:
      "Bookings, staff, payments and GST invoices in one app built for car wash and detailing businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
