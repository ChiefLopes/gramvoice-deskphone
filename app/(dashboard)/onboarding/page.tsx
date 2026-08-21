"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Check,
  ChevronLeft,
  Hash,
  MapPin,
  PartyPopper,
  PhoneCall,
  PlugZap,
  ShieldCheck,
} from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import type { DID, PhoneModel } from "@/lib/types";
import { cn, formatNGN } from "@/lib/utils";

const STEPS = ["Welcome", "Your number", "Your phone", "Delivery & pay"] as const;

/** Flat monthly plan for every customer — unlimited calls, number included. */
const MONTHLY_PLAN = 36000;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [didId, setDidId] = useState<string | null>(null);
  const [modelId, setModelId] = useState<string | null>(null);
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | null>(null);

  const models = useQuery({
    queryKey: ["models"],
    queryFn: () => api.get<PhoneModel[]>("/api/store/models"),
  });
  const dids = useQuery({
    queryKey: ["dids"],
    queryFn: () => api.get<{ dids: DID[] }>("/api/store/dids?limit=12"),
  });

  const order = useMutation({
    mutationFn: () =>
      api.post<{ checkout_url: string; id: string }>("/api/orders", {
        phone_model_id: modelId,
        did_number_id: didId,
        shipping_address: address,
      }),
    onSuccess: (data) => {
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        router.push(`/orders/${data.id}`);
      }
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Could not place order"),
  });

  const selectedModel = models.data?.find((m) => m.id === modelId);
  const selectedDid = dids.data?.dids.find((d) => d.id === didId);
  // First payment = device only; the ₦36k plan bills monthly after activation.
  const total = selectedModel?.price ?? 0;

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Set up your deskphone</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Four quick steps and your business line is on its way.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="mt-1 whitespace-nowrap text-sm text-neutral-400 hover:text-brand"
        >
          Skip for now
        </Link>
      </div>

      {/* Progress */}
      <ol className="mb-8 flex items-center gap-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                i < step
                  ? "bg-emerald-500 text-white"
                  : i === step
                    ? "bg-brand text-white"
                    : "bg-neutral-100 text-neutral-400"
              )}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span
              className={cn(
                "hidden text-xs font-medium sm:block",
                i === step ? "text-neutral-900" : "text-neutral-400"
              )}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <span
                className={cn(
                  "h-px flex-1",
                  i < step ? "bg-emerald-400" : "bg-neutral-200"
                )}
              />
            )}
          </li>
        ))}
      </ol>

      {/* Step 0 — Welcome */}
      {step === 0 && (
        <div className="rounded-2xl border border-neutral-100 bg-white p-8 text-center shadow-card">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand">
            <PhoneCall className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold">
            Welcome to GramVoice Deskphone 👋
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600">
            We&apos;ll help you pick a Nigerian business number, choose a phone,
            and get it delivered pre-configured — just plug it in and start
            calling.
          </p>
          <ul className="mx-auto mt-6 grid max-w-md gap-3 text-left">
            {[
              {
                icon: Hash,
                title: "Pick your number",
                body: "A real Nigerian DID that customers can call.",
              },
              {
                icon: PlugZap,
                title: "Zero configuration",
                body: "Your phone ships ready — extension already loaded.",
              },
              {
                icon: ShieldCheck,
                title: "Full control",
                body: "Caller ID, forwarding and DND from your dashboard.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="flex items-start gap-3 rounded-xl bg-neutral-50 p-3"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-neutral-500">{body}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button size="lg" className="mt-8 w-full" onClick={() => setStep(1)}>
            Start setup
          </Button>
        </div>
      )}

      {/* Step 1 — Number */}
      {step === 1 && (
        <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-card">
          <h2 className="font-bold">Choose your business number</h2>
          <p className="mt-1 text-sm text-neutral-500">
            This is the number customers will dial. Included in your monthly
            plan.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(dids.data?.dids ?? []).map((d) => (
              <button
                key={d.id}
                onClick={() => setDidId(d.id)}
                className={cn(
                  "rounded-xl border p-4 text-center transition-all",
                  didId === d.id
                    ? "border-brand ring-2 ring-brand/30"
                    : "border-neutral-100 hover:border-brand-200"
                )}
              >
                <p className="font-semibold">{d.number}</p>
                <p className="mt-1 text-xs text-emerald-600">Included</p>
              </button>
            ))}
          </div>
          <WizardNav
            onBack={() => setStep(0)}
            onNext={() => setStep(2)}
            nextDisabled={!didId}
          />
        </div>
      )}

      {/* Step 2 — Phone */}
      {step === 2 && (
        <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-card">
          <h2 className="font-bold">Choose your phone</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Every phone arrives pre-provisioned with{" "}
            {selectedDid ? (
              <span className="font-medium text-brand">{selectedDid.number}</span>
            ) : (
              "your number"
            )}{" "}
            — no setup needed.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(models.data ?? []).map((m) => (
              <button
                key={m.id}
                onClick={() => setModelId(m.id)}
                className={cn(
                  "overflow-hidden rounded-xl border text-left transition-all",
                  modelId === m.id
                    ? "border-brand ring-2 ring-brand/30"
                    : "border-neutral-100 hover:border-brand-200"
                )}
              >
                {m.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.image_url}
                    alt={m.display_name}
                    className="h-36 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-36 w-full items-center justify-center bg-neutral-50 text-neutral-300">
                    <PhoneCall className="h-10 w-10" />
                  </div>
                )}
                <div className="p-4">
                  <p className="font-semibold">{m.display_name}</p>
                  <p className="mt-1 text-sm text-neutral-500">
                    <span className="font-bold text-brand">
                      {formatNGN(m.price)}
                    </span>{" "}
                    one-time
                  </p>
                </div>
              </button>
            ))}
          </div>
          <WizardNav
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
            nextDisabled={!modelId}
          />
        </div>
      )}

      {/* Step 3 — Delivery & pay */}
      {step === 3 && (
        <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-card">
          <h2 className="font-bold">Delivery & payment</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Where should we ship your phone?
          </p>

          <div className="mt-5 flex items-start gap-3 rounded-xl bg-neutral-50 p-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street address, city, state"
              rows={2}
              className="w-full resize-none rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          {/* Summary */}
          <dl className="mt-5 space-y-2 border-t border-neutral-100 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-neutral-500">
                {selectedModel?.display_name} · one-time
              </dt>
              <dd>{formatNGN(selectedModel?.price ?? 0)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">
                Unlimited Plan · {selectedDid?.number ?? "your number"} included
              </dt>
              <dd>
                {formatNGN(MONTHLY_PLAN)}/mo
                <span className="block text-right text-xs text-neutral-400">
                  starts after activation
                </span>
              </dd>
            </div>
            <div className="flex justify-between border-t border-neutral-100 pt-3 text-base font-bold">
              <dt>Total today</dt>
              <dd className="text-brand">{formatNGN(total)}</dd>
            </div>
          </dl>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="mt-6 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={() => setStep(2)}>
              <ChevronLeft className="h-4 w-4" /> Back
            </Button>
            <Button
              size="lg"
              disabled={!address.trim() || order.isPending}
              onClick={() => order.mutate()}
            >
              {order.isPending
                ? "Placing order…"
                : `Pay ${formatNGN(total)} · device only`}
            </Button>
          </div>
        </div>
      )}

      {/* Done hint after payment redirect target */}
      {step === 3 && !order.isPending && !error && (
        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-400">
          <PartyPopper className="h-3.5 w-3.5" />
          After payment we provision your phone and ship it within 2–3 days.
        </p>
      )}
    </div>
  );
}

function WizardNav({
  onBack,
  onNext,
  nextDisabled,
}: {
  onBack: () => void;
  onNext: () => void;
  nextDisabled: boolean;
}) {
  return (
    <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
      <Button variant="ghost" onClick={onBack}>
        <ChevronLeft className="h-4 w-4" /> Back
      </Button>
      <Button onClick={onNext} disabled={nextDisabled}>
        Continue
      </Button>
    </div>
  );
}
