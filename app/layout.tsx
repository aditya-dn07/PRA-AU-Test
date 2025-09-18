import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Sentient font family
const sentient = localFont({
  src: [
    {
      path: "../public/fonts/Sentient/Sentient-Extralight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-ExtralightItalic.otf",
      weight: "200",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-sentient",
});

// URWGothic font family
const urwGothic = localFont({
  src: [
    {
      path: "../public/fonts/URWGothic/URWGothic-Book.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/URWGothic/URWGothic-BookOblique.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/URWGothic/URWGothic-Demi.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/URWGothic/URWGothic-DemiOblique.ttf",
      weight: "600",
      style: "italic",
    },
  ],
  variable: "--font-urw-gothic",
});

export const metadata: Metadata = {
  title: "Property Developers in Christchurch | PRA Developments",
  description: "Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating across New Zealand and Australia. Founded by Ali and his two sons, Paiman and Arman, our trio combines a wealth of entrepreneurial experience with a shared passion for delivering the best real estate experiences possible. With a background of owning and managing several successful businesses overseas, we bring a global perspective and deep expertise to every project we undertake.",
  icons: {
    icon: [
      { url: "/favicon/favicon-pra-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-pra-180x180.png", sizes: "180x180", type: "image/png" },
      { url: "/favicon/favicon-pra-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon/favicon-pra-270x270.png", sizes: "270x270", type: "image/png" },
    ],
    apple: [
      { url: "/favicon/favicon-pra-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${sentient.variable} ${urwGothic.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
