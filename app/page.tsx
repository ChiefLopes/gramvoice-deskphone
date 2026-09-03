import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Phone,
  CreditCard,
  Settings,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Choose your number",
    body: "Browse available Nigerian DID numbers and pick one that fits your business.",
  },
  {
    icon: CreditCard,
    title: "Complete payment",
    body: "Simple checkout — your SIP account is created instantly after payment.",
  },
  {
    icon: Settings,
    title: "Configure & connect",
    body: "Get your SIP credentials and instructions. Works with any deskphone or softphone app.",
  },
];

const features = [
  {
    icon: BarChart3,
    title: "Call Logs",
    body: "Track all incoming, outgoing, and missed calls with full details.",
  },
  {
    icon: Phone,
    title: "Connection Status",
    body: "Real-time dashboard shows your phone registration status.",
  },
  {
    icon: Zap,
    title: "Instant Activation",
    body: "No waiting. Start receiving calls as soon as you connect.",
  },
];

const perks = [
  "Nigerian business numbers",
  "Instant SIP credentials",
  "Works with any SIP device",
  "Dashboard & call logs",
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-neutral-950 font-sans">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-neutral-800/50 bg-neutral-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="GramVoice"
              width={140}
              height={24}
              className="h-7 w-auto brightness-110"
              priority
            />
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-400 md:flex">
            <a href="#how" className="transition-colors hover:text-brand">
              How it works
            </a>
            <a href="#features" className="transition-colors hover:text-brand">
              Features
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button
                variant="ghost"
                size="sm"
                className="text-neutral-300 hover:bg-neutral-800/50 hover:text-brand"
              >
                Log in
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="bg-brand hover:bg-brand/90 text-neutral-950 font-semibold">
                Get started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        {/* Brand glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-brand/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-[-15%] top-40 h-[420px] w-[420px] rounded-full bg-brand/15 blur-[100px]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-20 lg:grid-cols-2 lg:pt-32">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft border border-brand/20 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand">
              <Zap className="h-3.5 w-3.5" /> INSTANT ACTIVATION
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-neutral-50 sm:text-5xl xl:text-6xl">
              Your business phone line,{" "}
              <span className="bg-gradient-to-r from-brand via-brand/90 to-brand/70 bg-clip-text text-transparent">
                ready in minutes
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-400 lg:mx-0">
              Buy a Nigerian number, get instant SIP credentials, and start taking calls. 
              Use any deskphone or softphone app. Simple dashboard for call logs and status.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-brand hover:bg-brand/90 text-neutral-950 font-semibold shadow-glow-sm sm:w-auto">
                  Get your number
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full border-neutral-700 bg-transparent text-neutral-300 hover:bg-neutral-800/50 hover:text-brand sm:w-auto">
                  Log in
                </Button>
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-neutral-400 sm:grid-cols-2">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="absolute inset-x-8 bottom-0 top-10 rounded-[3rem] bg-brand/20 blur-3xl"
            />
            <Image
              src="/ipphone_lg.png"
              alt="GramVoice Deskphone"
              width={999}
              height={1024}
              priority
              className="relative mx-auto w-full max-w-sm drop-shadow-2xl lg:max-w-md opacity-90"
            />
            {/* Floating status card */}
            <div className="absolute -bottom-2 left-0 hidden rounded-2xl border border-neutral-800 bg-neutral-900/95 px-4 py-3 shadow-card backdrop-blur sm:block">
              <p className="text-xs text-neutral-500">Connection Status</p>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-neutral-100">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                SIP Registered
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-neutral-900/30 py-24 border-y border-neutral-800/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-50 sm:text-4xl">
              Three simple steps to your business line
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="group relative rounded-3xl border border-neutral-800 bg-neutral-900/50 p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-glow-sm backdrop-blur-sm"
              >
                <span className="absolute right-6 top-6 text-5xl font-bold text-neutral-800 transition-colors group-hover:text-neutral-700">
                  {i + 1}
                </span>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand/80 text-neutral-950 shadow-glow-sm">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-100">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-50 sm:text-4xl">
              Everything you need in one dashboard
            </h2>
            <p className="mt-4 text-neutral-400">
              Monitor your connection and track every call from a clean interface.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border border-neutral-800 bg-neutral-900/50 p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-glow-sm backdrop-blur-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft border border-brand/20 text-brand">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-neutral-100">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-brand/95 to-brand/90 px-8 py-16 text-center shadow-glow sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-black/10 blur-3xl"
          />
          <h2 className="relative text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Ready for your business phone line?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-neutral-950/80">
            Get your Nigerian number and SIP credentials in minutes. No hardware required.
          </p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full bg-neutral-950 text-neutral-50 hover:bg-neutral-900 sm:w-auto"
              >
                Create your account
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full border-neutral-950/30 bg-transparent text-neutral-950 hover:bg-neutral-950/10 sm:w-auto"
              >
                Log in
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800/50 bg-neutral-950 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <Image
            src="/logo.png"
            alt="GramVoice"
            width={120}
            height={21}
            className="h-6 w-auto brightness-110 opacity-90"
          />
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} GramVoice Deskphone. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-neutral-500">
            <a href="#how" className="transition-colors hover:text-brand">
              How it works
            </a>
            <a href="#features" className="transition-colors hover:text-brand">
              Features
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
