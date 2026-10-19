/**
 * Page numbers to render for a pager: always the first and last page and the
 * current page with its neighbours, with "…" standing in for skipped runs.
 * A gap of exactly one page is filled with that page rather than an ellipsis.
 *
 *   pageList(1, 146)  -> 1 2 3 … 146
 *   pageList(5, 146)  -> 1 … 4 5 6 … 146
 */
export function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 1) return total === 1 ? [1] : [];

  const wanted = new Set<number>([1, total, current - 1, current, current + 1]);
  // Near the start, show a few pages rather than just "1 2 …".
  if (current <= 2) {
    wanted.add(2);
    wanted.add(3);
  }
  const pages = Array.from(wanted).filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  const out: (number | "…")[] = [];
  pages.forEach((p, i) => {
    if (i > 0) {
      const gap = p - pages[i - 1];
      if (gap === 2) out.push(pages[i - 1] + 1);
      else if (gap > 2) out.push("…");
    }
    out.push(p);
  });
  return out;
}
