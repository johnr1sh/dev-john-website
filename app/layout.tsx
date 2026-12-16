import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://johnrish.site"),
  title: {
    default: "Dev. John — Independent Developer & Digital Problem Solver",
    template: "%s — Dev. John"
  },
  description: "Independent full-stack developer building thoughtful websites, web applications, and digital systems for businesses and teams.",
  applicationName: "Dev. John",
  openGraph: {
    type: "website",
    title: "Dev. John — Independent Developer & Digital Problem Solver",
    description: "Thoughtful digital products, websites, and systems built with purpose.",
    siteName: "Dev. John"
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev. John — Independent Developer",
    description: "Independent developer building thoughtful digital experiences."
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11110f"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}