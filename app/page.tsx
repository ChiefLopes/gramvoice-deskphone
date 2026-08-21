import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  PhoneCall,
  PackageCheck,
  Plug,
  ShieldCheck,
  Mic,
  Forward,
  BellOff,
  ListOrdered,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Pick your phone & number",
    body: "Choose from Yealink and Grandstream devices with a Nigerian DID number.",
  },
  {
    icon: PackageCheck,
    title: "We pre-configure it",
    body: "Your phone ships already provisioned — extension, number and caller ID set up.",
  },
  {
    icon: Plug,
    title: "Plug in & call",
    body: "Connect it to your network. It registers automatically. That's it.",
  },
];

const features = [
  {
    icon: Mic,
    title: "Custom caller ID",
    body: "Control the number people see when your team calls out — per device, instantly.",
  },
  {
    icon: Forward,
    title: "Call forwarding",
    body: "Route calls to any number when you're away from the desk. One toggle.",
  },
  {
    icon: BellOff,
    title: "Do not disturb",
    body: "Silence a device after hours without unplugging anything.",
  },
  {
    icon: ListOrdered,
    title: "Call logs & insights",
    body: "Every inbound and outbound call recorded with durations and outcomes.",
  },
];

const perks = [
  "Nigerian business numbers",
  "Ships in days, not weeks",
  "No IT team required",
  "Live status monitoring",
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white font-sans">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-gradient-to-b from-neutral-950 via-neutral-950/95 to-neutral-900/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="GramVoice"
              width={140}
              height={24}
              className="h-7 w-auto"
              priority
            />
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-300 md:flex">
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
                className="text-neutral-200 hover:bg-white/10 hover:text-brand"
              >
                Log in
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        {/* soft brand glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-gradient-to-br from-brand-100 via-brand-200/60 to-transparent blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-[-15%] top-40 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-brand-50 via-brand-100/50 to-transparent blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-16 lg:grid-cols-2 lg:pt-20">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-600 ring-1 ring-inset ring-brand-200">
              <ShieldCheck className="h-3.5 w-3.5" /> WORKS OUT OF THE BOX
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl xl:text-6xl">
              A business phone line,{" "}
              <span className="bg-gradient-to-r from-brand to-brand-300 bg-clip-text text-transparent">
                delivered ready to use
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 lg:mx-0">
              Buy an IP desk phone with a Nigerian number. It arrives
              pre-configured — plug it in and start taking calls. Manage caller
              ID, forwarding and call logs from one clean dashboard.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full shadow-glow-sm sm:w-auto">
                  Order your deskphone
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  I already have one
                </Button>
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-neutral-600">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Hero phone image */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="absolute inset-x-8 bottom-0 top-10 rounded-[3rem] bg-gradient-to-b from-brand-200/70 via-brand-100/60 to-white blur-xl"
            />
            <Image
              src="/ipphone_lg.png"
              alt="GramVoice IP deskphone"
              width={999}
              height={1024}
              priority
              className="relative mx-auto w-full max-w-sm drop-shadow-2xl lg:max-w-md"
            />
            {/* floating status card */}
            <div className="absolute -bottom-2 left-0 hidden rounded-2xl border border-neutral-100 bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:block">
              <p className="text-xs text-neutral-500">Online now</p>
              <p className="flex items-center gap-1.5 text-sm font-semibold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Ext 1001 · Registered
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-neutral-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              From order to first call in three steps
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="group relative rounded-3xl border border-neutral-100 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow-sm"
              >
                <span className="absolute right-6 top-6 text-5xl font-bold text-brand-50 transition-colors group-hover:text-brand-100">
                  {i + 1}
                </span>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-300 text-white shadow-glow-sm">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
          <div className="relative order-2 mx-auto flex items-end justify-center gap-6 lg:order-1">
            <div
              aria-hidden
              className="absolute inset-x-10 bottom-0 top-16 rounded-[3rem] bg-gradient-to-t from-brand-100/70 to-transparent blur-xl"
            />
            <Image
              src="/ipphone_md.png"
              alt="IP deskphone front view"
              width={795}
              height={836}
              className="relative w-56 rounded-3xl drop-shadow-xl sm:w-64"
            />
            <Image
              src="/ipphone_sm.png"
              alt="IP deskphone side view"
              width={328}
              height={655}
              className="relative w-28 rounded-3xl drop-shadow-lg sm:w-32"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Hardware that just works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Office-grade phones, zero setup headaches
            </h2>
            <p className="mt-5 leading-relaxed text-neutral-600">
              We only stock devices we trust — Yealink and Grandstream handsets
              with HD audio, PoE support and crystal-clear speakerphones. Every
              unit is flashed with your extension before it leaves our office.
            </p>
            <ul className="mt-7 space-y-3.5">
              {[
                "HD voice on every call",
                "Power over Ethernet — one cable",
                "Provisioned over the air, updates are automatic",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <span className="text-neutral-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/register" className="mt-8 inline-block">
              <Button variant="outline" size="lg">
                Browse available phones
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-neutral-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Control everything from your dashboard
            </h2>
            <p className="mt-4 text-neutral-600">
              No support tickets, no waiting. Changes apply to your phone in
              seconds.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border border-neutral-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-brand-400 to-brand-300 px-8 py-16 text-center shadow-glow sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/10 blur-2xl"
          />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to sound like a real business?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/90">
            Get your Nigerian number and a pre-configured deskphone delivered to
            your door.
          </p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full bg-white !text-brand hover:bg-brand-50 sm:w-auto"
              >
                Create your account
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full border-white/60 bg-transparent !text-white hover:bg-white/10 sm:w-auto"
              >
                Log in
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-gradient-to-b from-neutral-950 to-black py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <Image
            src="/logo.png"
            alt="GramVoice"
            width={120}
            height={21}
            className="h-6 w-auto opacity-90"
          />
          <p className="text-sm text-neutral-400">
            © {new Date().getFullYear()} GramVoice Deskphone. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-neutral-400">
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
