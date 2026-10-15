"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "lucide-react";

export interface RowMenuItem {
  label: string;
  /** Return `false` to report failure: the feedback is then skipped rather than claiming success. */
  onSelect: () => void | boolean | Promise<void | boolean>;
  /** If set, shown in place of the label for a moment after selecting, before the menu closes. */
  feedback?: string;
}

/**
 * A "⋮" button with a small action menu.
 *
 * The menu is portalled and positioned with `fixed`, because it opens from
 * inside a table whose wrapper clips overflow — an absolutely positioned menu
 * would be cut off on the last rows.
 */
export default function RowMenu({ label, items }: { label: string; items: RowMenuItem[] }) {
  const [pos, setPos] = useState<{ top: number; right: number } | null>(null);
  const [done, setDone] = useState<number | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const open = pos !== null;

  const close = () => {
    setPos(null);
    setDone(null);
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !buttonRef.current?.contains(t)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    // A fixed menu would float away from its row if anything scrolled or resized.
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const toggle = () => {
    if (open) return close();
    const r = buttonRef.current!.getBoundingClientRect();
    setPos({ top: r.bottom + 4, right: window.innerWidth - r.right });
  };

  const select = async (item: RowMenuItem, index: number) => {
    const ok = await item.onSelect();
    if (item.feedback && ok !== false) {
      setDone(index);
      setTimeout(close, 700);
    } else {
      close();
    }
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-6 w-6 items-center justify-center rounded-md text-[#a3a3a3] transition-colors hover:bg-white/5 hover:text-white"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{ position: "fixed", top: pos.top, right: pos.right }}
            className="z-[45] w-48 rounded-lg border border-white/10 bg-[#161719] p-1 shadow-2xl"
          >
            {items.map((item, i) => (
              <button
                key={item.label}
                role="menuitem"
                onClick={() => select(item, i)}
                className="flex w-full items-center rounded-md px-3 py-2 text-left text-[13px] text-neutral-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {done === i && item.feedback ? item.feedback : item.label}
              </button>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
