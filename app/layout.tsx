import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "./providers";
import "./globals.css";

/*
 * Fonts are kept in app/fonts rather than fetched from Google during the build,
 * which made Vercel builds fail whenever that download misbehaved.
 *
 * Each family is two files. "latin" is preloaded. "ext" holds the naira sign and
 * accented letters (ọ, ẹ, ṣ); browsers fetch it only when a page uses one.
 * globals.css joins the two into --font-sans, --font-display and --font-mono.
 */
const interLatin = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 700",
  variable: "--font-sans-latin",
  display: "swap",
});

const interExt = localFont({
  src: "./fonts/inter-ext.woff2",
  weight: "400 700",
  variable: "--font-sans-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-0130, U+0132-0151, U+0154-02BA, U+02BD-02C5, U+02C7-02D9, U+02DB, U+02DD-0303, U+0305-0307, U+0309-0328, U+032A-036F, U+1E00-1EFF, U+20A0-20AB, U+20AD-20C0, U+2190, U+2192",
    },
  ],
});

const jakartaLatin = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "600 800",
  variable: "--font-display-latin",
  display: "swap",
});

const jakartaExt = localFont({
  src: "./fonts/plus-jakarta-sans-ext.woff2",
  weight: "600 800",
  variable: "--font-display-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-0130, U+0132-0151, U+0154-02BA, U+02BD-02C5, U+02C7-02D9, U+02DB, U+02DD-0303, U+0305-0307, U+0309-0328, U+032A-036F, U+1E00-1EFF, U+20A0-20AB, U+20AD-20C0, U+2190, U+2192",
    },
  ],
});

const monoLatin = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 600",
  variable: "--font-mono-latin",
  display: "swap",
  preload: false,
});

const monoExt = localFont({
  src: "./fonts/jetbrains-mono-ext.woff2",
  weight: "400 600",
  variable: "--font-mono-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-0130, U+0132-0151, U+0154-02BA, U+02BD-02C5, U+02C7-02D9, U+02DB, U+02DD-0303, U+0305-0307, U+0309-0328, U+032A-036F, U+1E00-1EFF, U+20A0-20AB, U+20AD-20C0, U+2190, U+2192",
    },
  ],
});

const fontVariables = [interLatin, interExt, jakartaLatin, jakartaExt, monoLatin, monoExt]
  .map((font) => font.variable)
  .join(" ");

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
      className={fontVariables}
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
