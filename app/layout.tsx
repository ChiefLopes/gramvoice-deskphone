import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GramVoice Deskphone",
  description:
    "Buy an IP phone with a Nigerian number, pre-configured and ready to plug in.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={josefin.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
