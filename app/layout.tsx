import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GramVoice Deskphone",
  description:
    "Buy an IP phone with a Nigerian number, pre-configured and ready to plug in.",
};

/**
 * `colorScheme: "light dark"` is what makes the browser's own chrome follow the
 * device theme — form controls, the default scrollbar, and the canvas behind
 * the page during navigation. Without it those stay in the light default and
 * flash white on a dark device. `themeColor` does the same for the mobile
 * browser's address bar; the two entries are media-matched so it tracks the
 * device rather than being pinned to one colour.
 */
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
