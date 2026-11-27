"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, CheckCheck, Hash, PackageCheck, PhoneCall, ShieldAlert, Wallet } from "lucide-react";
import { api, tokenStore } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { AppNotification, NotificationsResponse } from "@/lib/types";

const KEY = ["notifications"];

const icons: Record<string, typeof Bell> = {
  order: PackageCheck,
  wallet: Wallet,
  plan: PhoneCall,
  number: Hash,
  security: ShieldAlert,
};

/** "just now", "5m ago", "3h ago", "2d ago", then a date. */
function timeAgo(iso: string) {
  const secs = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (secs < 60) return "just now";
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  if (secs < 7 * 86400) return `${Math.floor(secs / 86400)}d ago`;
  return new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "short" });
}

/** The bell in the dashboard header: unread count, and a list of what has happened. */
export default function NotificationBell() {
  const router = useRouter();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const query = useQuery({
    queryKey: KEY,
    queryFn: () => api.get<NotificationsResponse>("/api/notifications?limit=20"),
    enabled: Boolean(tokenStore.access),
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
    staleTime: 20_000,
  });
  const items = query.data?.notifications ?? [];
  const unread = query.data?.unread ?? 0;

  // Marking read updates the list straight away; the server's answer confirms it.
  const markRead = useMutation({
    mutationFn: (body: { ids?: string[]; all?: boolean }) => api.post<{ unread: number }>("/api/notifications/read", body),
    onMutate: async (body) => {
      await qc.cancelQueries({ queryKey: KEY });
      const prev = qc.getQueryData<NotificationsResponse>(KEY);
      if (prev) {
        const ids = new Set(body.ids ?? []);
        const next = prev.notifications.map((n) => (body.all || ids.has(n.id) ? { ...n, read: true } : n));
        qc.setQueryData<NotificationsResponse>(KEY, { notifications: next, unread: next.filter((n) => !n.read).length });
      }
      return { prev };
    },
    onError: (_e, _b, ctx) => ctx?.prev && qc.setQueryData(KEY, ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: KEY }),
  });

  useEffect(() => {
    if (!open) return;
    query.refetch();
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const openItem = (n: AppNotification) => {
    if (!n.read) markRead.mutate({ ids: [n.id] });
    if (n.link) {
      setOpen(false);
      router.push(n.link);
    }
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="relative flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated text-fg/80 transition-colors hover:bg-line"
      >
        <Bell className="h-4 w-4" />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#FF9C4B] px-1 text-[10px] font-bold leading-none text-surface">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="fixed inset-x-3 top-16 z-40 overflow-hidden rounded-xl border border-line bg-surface-raised shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[380px]"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-[14px] font-semibold text-fg">Notifications</p>
            <button
              type="button"
              disabled={unread === 0 || markRead.isPending}
              onClick={() => markRead.mutate({ all: true })}
              className="flex items-center gap-1.5 text-[12px] text-fg-muted transition-colors hover:text-fg disabled:cursor-default disabled:opacity-40 disabled:hover:text-fg-muted"
            >
              <CheckCheck className="h-3.5 w-3.5" /> Mark all as read
            </button>
          </div>

          <div className="max-h-[420px] overflow-y-auto">
            {query.isLoading ? (
              <p className="px-4 py-10 text-center text-[13px] text-fg-muted/70">Loading…</p>
            ) : query.isError && items.length === 0 ? (
              <p className="px-4 py-10 text-center text-[13px] text-fg-muted/70">Couldn&apos;t load notifications.</p>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
                <Bell className="h-6 w-6 text-fg-muted/60" />
                <p className="text-[13px] text-fg-muted">You&apos;re all caught up.</p>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {items.map((n) => {
                  const Icon = icons[n.kind] ?? Bell;
                  return (
                    <li key={n.id}>
                      <button
                        type="button"
                        onClick={() => openItem(n)}
                        className={cn(
                          "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-fg/5",
                          !n.read && "bg-fg/[0.04]"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                            n.kind === "security" ? "bg-red-500/10 text-red-400" : "bg-[#FF9C4B]/10 text-accent"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-start justify-between gap-2">
                            <span className={cn("text-[13px] leading-5", n.read ? "text-fg/80" : "font-semibold text-fg")}>
                              {n.title}
                            </span>
                            {!n.read && <span aria-label="Unread" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF9C4B]" />}
                          </span>
                          {n.body && <span className="mt-0.5 line-clamp-2 block text-[12px] leading-4 text-fg-muted">{n.body}</span>}
                          <span className="mt-1 block text-[11px] text-fg-muted/70">{timeAgo(n.created_at)}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
