import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Green Valley Hotel | Lakeside Retreat in Kampala, Uganda",
  description:
    "Experience serenity at Green Valley Hotel, Makindye. Overlooking Lake Victoria, offering luxury accommodation, restaurant, bar, gym, and conference facilities. Book your stay today.",
  openGraph: {
    title: "Green Valley Hotel | Kampala, Uganda",
    description:
      "Your lakeside escape in Kampala. Luxury accommodation, dining, and events overlooking Lake Victoria.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
