"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Building2, User, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { ErrorState } from "@/components/ui/states";
import { Logo } from "@/components/branding/logo";
import { cn } from "@/lib/utils";
import type { Customer } from "@/lib/types";

const teamSizes = ["1", "2-10", "11-50", "51-200", "200+"];

const useCases = [
  { value: "business_line", label: "A business phone line" },
  { value: "customer_support", label: "Customer support" },
  { value: "sales", label: "Sales & outreach" },
  { value: "remote_team", label: "A remote team" },
  { value: "personal", label: "Personal use" },
  { value: "other", label: "Something else" },
];

const heardFroms = [
  { value: "search", label: "Google / search" },
  { value: "social", label: "Social media" },
  { value: "friend", label: "A friend or colleague" },
  { value: "telegram", label: "Telegram" },
  { value: "advert", label: "An advert" },
  { value: "other", label: "Other" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { refresh } = useAuth();

  const [step, setStep] = useState(0);
  const [accountType, setAccountType] = useState<"individual" | "organization" | "">("");
  const [organizationName, setOrganizationName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("");
  const [heardFrom, setHeardFrom] = useState("");

  const submit = useMutation({
    mutationFn: () =>
      api.post<Customer>("/api/onboarding", {
        account_type: accountType,
        organization_name: organizationName,
        team_size: teamSize,
        use_case: useCase,
        heard_from: heardFrom,
        phone_number: phoneNumber,
      }),
    onSuccess: async () => {
      // Re-read the session so the layout sees onboarded=true and stops
      // redirecting back here.
      await refresh();
      router.replace("/dashboard");
    },
  });

  const steps = [
    { title: "How will you use Gramvoice?", subtitle: "This helps us set your account up correctly." },
    { title: "Tell us about your work", subtitle: "It takes a moment and shapes what we show you." },
    { title: "One last thing", subtitle: "How did you find us?" },
  ];

  const canContinue =
    step === 0
      ? accountType !== "" &&
        (accountType === "individual" || organizationName.trim() !== "")
      : step === 1
        ? useCase !== ""
        : heardFrom !== "";

  const next = () => {
    if (step < 2) setStep((s) => s + 1);
    else submit.mutate();
  };

  return (
    <div className="min-h-screen bg-surface-raised">
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-12">
      <div className="toon-card rounded-[28px] p-6 shadow-[0_10px_0_var(--toon-shade)] sm:p-9">
      <div className="mb-8">
        <div className="mb-6">
          <Logo priority />
        </div>

        {/* Progress */}
        <div className="mb-8 flex gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-3 flex-1 rounded-full border-2 transition-colors",
                i <= step ? "border-[#161719] bg-brand" : "border-line-strong bg-surface-elevated"
              )}
            />
          ))}
        </div>

        <h1 className="toon-title text-3xl leading-tight sm:text-4xl">{steps[step].title}</h1>
        <p className="mt-2 text-base font-medium text-fg-muted">{steps[step].subtitle}</p>
      </div>

      <div className="space-y-6">
        {step === 0 && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <ChoiceCard
                selected={accountType === "individual"}
                onClick={() => setAccountType("individual")}
                icon={<User className="h-5 w-5" />}
                title="Individual"
                description="A line for me"
              />
              <ChoiceCard
                selected={accountType === "organization"}
                onClick={() => setAccountType("organization")}
                icon={<Building2 className="h-5 w-5" />}
                title="Organization"
                description="Lines for my team"
              />
            </div>

            {accountType === "organization" && (
              <div>
                <Label htmlFor="org">Organization name</Label>
                <Input
                  id="org"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="Acme Ltd"
                  autoFocus
                />
              </div>
            )}

            <div>
              <Label htmlFor="phone">Phone number (optional)</Label>
              <Input
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+2348012345678"
              />
              <p className="mt-1.5 text-xs text-fg-muted">
                How support reaches you. Not your Gramvoice number.
              </p>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <Label>What will you use it for?</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {useCases.map((u) => (
                  <PillChoice
                    key={u.value}
                    selected={useCase === u.value}
                    onClick={() => setUseCase(u.value)}
                    label={u.label}
                  />
                ))}
              </div>
            </div>

            {accountType === "organization" && (
              <div>
                <Label>How big is your team?</Label>
                <div className="flex flex-wrap gap-2">
                  {teamSizes.map((t) => (
                    <PillChoice
                      key={t}
                      selected={teamSize === t}
                      onClick={() => setTeamSize(t)}
                      label={t === "1" ? "Just me" : `${t} people`}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <div>
            <Label>How did you hear about Gramvoice?</Label>
            <div className="grid gap-2 sm:grid-cols-2">
              {heardFroms.map((h) => (
                <PillChoice
                  key={h.value}
                  selected={heardFrom === h.value}
                  onClick={() => setHeardFrom(h.value)}
                  label={h.label}
                />
              ))}
            </div>
          </div>
        )}

        {submit.isError && (
          <ErrorState
            message={
              submit.error instanceof Error
                ? submit.error.message
                : "Could not save your answers"
            }
          />
        )}

        <div className="flex items-center justify-between pt-2">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
          ) : (
            <span />
          )}
          <Button onClick={next} disabled={!canContinue || submit.isPending}>
            {submit.isPending ? (
              "Saving…"
            ) : step === 2 ? (
              <>
                Finish <Check className="h-4 w-4" />
              </>
            ) : (
              <>
                Continue <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
      </div>
    </div>
    </div>
  );
}

function ChoiceCard({
  selected,
  onClick,
  icon,
  title,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex flex-col items-start gap-3 p-4 text-left transition-colors",
        selected
          ? "toon-card"
          : "toon-panel hover:border-line-strong"
      )}
    >
      <div
        className={cn(
          "toon-icon",
          !selected && "border-line-strong bg-surface-elevated text-fg-muted"
        )}
      >
        {icon}
      </div>
      <div>
        <p className="toon-title text-lg">{title}</p>
        <p className="text-sm text-fg-muted">{description}</p>
      </div>
    </button>
  );
}

function PillChoice({
  selected,
  onClick,
  label,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className="toon-chip min-h-11 px-4 text-sm"
    >
      {label}
    </button>
  );
}
