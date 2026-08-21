"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import type { Phone } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function PhonesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["phones"],
    queryFn: () => api.get<Phone[]>("/api/phones"),
  });

  if (isLoading) return <Centered>Loading…</Centered>;

  const phones = data ?? [];
  if (phones.length === 0) {
    return (
      <Centered>
        <p className="font-medium text-neutral-700">No phones yet</p>
        <p className="mt-1 text-sm text-neutral-500">
          Order your first deskphone from the store.
        </p>
        <Link href="/store" className="mt-4 inline-block text-sm font-medium text-brand hover:underline">
          Go to store →
        </Link>
      </Centered>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-6 text-2xl font-bold">My Phones</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {phones.map((p) => (
          <Link key={p.id} href={`/phones/${p.id}`}>
            <Card className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-start justify-between">
                <div>
                  <p className="text-lg font-semibold">{p.did_number}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    Ext {p.sip_extension}
                    {p.mac_address ? ` · ${p.mac_address}` : ""}
                  </p>
                  <p className="mt-2 text-xs text-neutral-500">
                    Last seen: {formatDate(p.last_registered_at)}
                  </p>
                </div>
                <StatusBadge status={p.status} />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      {children}
    </div>
  );
}
