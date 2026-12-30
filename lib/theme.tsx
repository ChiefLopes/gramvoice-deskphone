"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Theme preference.
 *
 * The site opens light. "system" is a real, first-class choice: it makes the
 * site follow the device, and the toggle always cycles through it.
 *
 * The preference maps onto the `data-theme` attribute consumed by the token
 * layer in app/globals.css:
 *   - "light"  -> data-theme="light"  (excluded from the prefers-dark block)
 *   - "dark"   -> data-theme="dark"   (matched by the explicit-override block)
 *   - "system" -> attribute REMOVED   (falls through to prefers-color-scheme)
 */
export type ThemePreference = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "gv-theme";

/** Used until the visitor picks one. Keep in step with THEME_BOOTSTRAP in app/layout.tsx. */
const DEFAULT_THEME = "light" as const;

type ThemeContextValue = {
  /** What the visitor chose. */
  preference: ThemePreference;
  /** What that actually renders as right now — "system" resolved against the device. */
  resolved: "light" | "dark";
  setPreference: (next: ThemePreference) => void;
  /** Advance System -> Light -> Dark -> System. */
  cycle: () => void;
  /** False until the client has read storage; lets the button avoid a wrong first paint. */
  ready: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const ORDER: ThemePreference[] = ["system", "light", "dark"];

function systemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Writes the preference to <html>. Kept in sync with the inline bootstrap
 * script in app/layout.tsx — if the attribute logic changes, change it there
 * too, or the pre-paint pass and the React pass will disagree for a frame.
 */
export function applyTheme(pref: ThemePreference) {
  const root = document.documentElement;
  if (pref === "system") {
    root.removeAttribute("data-theme");
    // Let the UA pick for native controls/scrollbars, same as the metadata default.
    root.style.colorScheme = "light dark";
  } else {
    root.setAttribute("data-theme", pref);
    // Pin native chrome too, otherwise a forced-light page still gets dark
    // form controls and scrollbars on a dark device.
    root.style.colorScheme = pref;
  }
}

function readStored(): ThemePreference {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {
    // Private mode / blocked storage — fall through to the default.
  }
  return DEFAULT_THEME;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start at the default on both server and first client render so markup matches;
  // the stored value is read in the effect below. The inline bootstrap script
  // has already put the right attribute on <html>, so there is no visible flash
  // even though this state starts out neutral.
  const [preference, setPref] = useState<ThemePreference>(DEFAULT_THEME);
  const [resolved, setResolved] = useState<"light" | "dark">(DEFAULT_THEME);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStored();
    setPref(stored);
    setResolved(stored === "system" ? systemTheme() : stored);
    applyTheme(stored);
    setReady(true);
  }, []);

  // Track the device while the preference is "system".
  useEffect(() => {
    if (preference !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setResolved(mq.matches ? "dark" : "light");
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [preference]);

  // Mirror the choice into other open tabs.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return;
      const next = readStored();
      setPref(next);
      setResolved(next === "system" ? systemTheme() : next);
      applyTheme(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPref(next);
    setResolved(next === "system" ? systemTheme() : next);
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Not fatal: the theme still applies for this page view.
    }
  }, []);

  const cycle = useCallback(() => {
    setPreference(ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length]);
  }, [preference, setPreference]);

  const value = useMemo(
    () => ({ preference, resolved, setPreference, cycle, ready }),
    [preference, resolved, setPreference, cycle, ready]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
