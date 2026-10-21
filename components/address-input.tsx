"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Loader2, LocateFixed, MapPin } from "lucide-react";

interface Suggestion {
  id: string;
  text: string;
  main: string;
  secondary?: string;
}

/**
 * Address field with Nigeria-only suggestions from our own /geo/suggest route and
 * a "use my location" button (/geo/reverse). If lookups fail it is still a plain
 * text field. Problems worth telling the user about go to `onMessage`.
 */
export default function AddressInput({
  value,
  onChange,
  onMessage,
  onEnterChosen,
  placeholder = "Enter business delivery address",
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  onMessage?: (m: string) => void;
  /** Called when a suggestion is picked with Enter or a tap. */
  onEnterChosen?: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const listId = useId();
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const skipNext = useRef(false);

  // Debounced lookup; a newer keystroke cancels the previous request.
  useEffect(() => {
    if (skipNext.current) {
      skipNext.current = false;
      return;
    }
    const q = value.trim();
    if (q.length < 3) {
      setItems([]);
      setLoading(false);
      return;
    }
    const ctl = new AbortController();
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/geo/suggest?q=${encodeURIComponent(q)}`, { signal: ctl.signal });
        const data = (await res.json()) as { suggestions: Suggestion[] };
        setItems(data.suggestions ?? []);
        setHighlight(-1);
        setOpen(true);
      } catch {
        /* aborted or offline: keep typing as free text */
      } finally {
        if (!ctl.signal.aborted) setLoading(false);
      }
    }, 300);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [value]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const choose = (text: string) => {
    skipNext.current = true;
    onChange(text);
    setItems([]);
    setOpen(false);
    onMessage?.("");
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && items.length) {
      e.preventDefault();
      setOpen(true);
      setHighlight((h) => (h + 1) % items.length);
    } else if (e.key === "ArrowUp" && items.length) {
      e.preventDefault();
      setHighlight((h) => (h <= 0 ? items.length - 1 : h - 1));
    } else if (e.key === "Enter" && open && highlight >= 0 && items[highlight]) {
      e.preventDefault();
      choose(items[highlight].text);
      onEnterChosen?.(items[highlight].text);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const locate = () => {
    if (!navigator.geolocation) {
      onMessage?.("Your browser can't share its location. Type the address instead.");
      return;
    }
    setLocating(true);
    onMessage?.("");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(`/geo/reverse?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`);
          const { address } = (await res.json()) as { address: string | null };
          if (address) choose(address);
          else onMessage?.("We couldn't work out an address for that spot. Type it instead.");
        } catch {
          onMessage?.("We couldn't look up your location. Type the address instead.");
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        onMessage?.("Location permission was declined. Type the address instead.");
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  return (
    <div ref={boxRef} className="relative flex min-w-0 flex-1 items-center gap-2">
      <MapPin className="h-5 w-5 shrink-0 text-white/50" />
      <input
        type="text"
        role="combobox"
        aria-expanded={open && items.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={highlight >= 0 ? `${listId}-${highlight}` : undefined}
        autoComplete="off"
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          onMessage?.("");
        }}
        onFocus={() => items.length && setOpen(true)}
        onKeyDown={onKey}
        placeholder={placeholder}
        className="h-11 w-full min-w-0 bg-transparent text-white placeholder-white/50 outline-none"
        style={{ fontFamily: "Arial", fontSize: "16px", letterSpacing: "-0.16px" }}
      />
      {loading && <Loader2 className="h-4 w-4 shrink-0 animate-spin text-white/50" aria-hidden />}
      <button
        type="button"
        onClick={locate}
        disabled={locating}
        aria-label="Use my current location"
        title="Use my current location"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-60"
      >
        {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
      </button>

      {open && items.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-3 max-h-[280px] overflow-y-auto rounded-2xl border border-white/10 bg-[#0D0D10] py-1.5 text-left shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)]"
        >
          {items.map((s, i) => (
            <li
              key={s.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === highlight}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(s.text);
              }}
              onMouseEnter={() => setHighlight(i)}
              className={`flex cursor-pointer items-start gap-3 px-4 py-2.5 ${i === highlight ? "bg-white/10" : ""}`}
              style={{ fontFamily: "Arial" }}
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9C4B]" />
              <span className="min-w-0">
                <span className="block truncate text-[14px] text-white">{s.main}</span>
                {s.secondary && <span className="block truncate text-[12px] text-white/50">{s.secondary}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
