import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  // Only small labels use it, so do not compete with the headline fonts.
  preload: false,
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
    { media: "(prefers-color-scheme: light)", color: "#FAF6F3" },
    { media: "(prefers-color-scheme: dark)", color: "#090A0D" },
  ],
};

/**
 * Runs before first paint, ahead of React, so a stored override is already on
 * <html> when the first pixels are drawn. Without it a visitor who chose light
 * on a dark device would see a dark flash on every navigation, because the
 * token layer falls back to prefers-color-scheme until the attribute exists.
 *
 * Deliberately tiny and dependency-free, and wrapped in try/catch because
 * localStorage throws outright in some privacy modes. With nothing stored the
 * site opens light, the look the landing page is drawn for. Keep the attribute logic
 * in step with applyTheme() in lib/theme.tsx.
 */
const THEME_BOOTSTRAP = `
(function(){try{
  var p = localStorage.getItem('gv-theme');
  var d = document.documentElement;
  if (p !== 'dark' && p !== 'system') p = 'light';
  if (p !== 'system') { d.setAttribute('data-theme', p); d.style.colorScheme = p; }
  else { d.removeAttribute('data-theme'); d.style.colorScheme = 'light dark'; }
}catch(e){document.documentElement.setAttribute('data-theme','light');}})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
