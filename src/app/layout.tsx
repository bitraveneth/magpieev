import type { Metadata } from "next";
import {
  Chakra_Petch,
  Inter,
  Manrope,
  Permanent_Marker,
  Racing_Sans_One,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const logoRacing = Racing_Sans_One({
  variable: "--font-logo-racing",
  weight: "400",
  subsets: ["latin"],
});

const logoDoodle = Permanent_Marker({
  variable: "--font-logo-doodle",
  weight: "400",
  subsets: ["latin"],
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Magpie EV",
    default: "Magpie EV",
  },
  description:
    "Browse brand-new electric vehicles from leading manufacturers worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${manrope.variable} ${logoRacing.variable} ${logoDoodle.variable} ${chakraPetch.variable} min-h-full flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
