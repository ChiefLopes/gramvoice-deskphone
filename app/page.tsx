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
      <header className="absolute top-0 z-50 w-full">
        <div className="mx-auto flex max-w-[1732px] items-center justify-between px-[101px] py-[50px]">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/nav-logo.png"
              alt="Gramvoice"
              width={220}
              height={45}
              className="h-[45px] w-[220px]"
              priority
            />
          </Link>
          
          {/* Center Nav Links */}
          <nav className="flex items-center gap-[25px] text-white" style={{ fontFamily: 'Arial', fontSize: '16px', lineHeight: '24px', letterSpacing: '-0.16px' }}>
            <a href="#features" className="transition-colors hover:text-[#FF9C4B]">
              Features
            </a>
            <a href="#how" className="transition-colors hover:text-[#FF9C4B]">
              How it works
            </a>
            <a href="#about" className="transition-colors hover:text-[#FF9C4B]">
              About
            </a>
            <a href="#blogs" className="transition-colors hover:text-[#FF9C4B]">
              Blogs
            </a>
            <a href="#contact" className="transition-colors hover:text-[#FF9C4B]">
              Contact Us
            </a>
          </nav>

          {/* Right buttons */}
          <div className="flex items-center gap-[30px]">
            <Link href="/login">
              <button className="text-white transition-colors hover:text-[#FF9C4B]" style={{ fontFamily: 'Arial', fontSize: '16px' }}>
                Log in
              </button>
            </Link>
            <Link href="/register">
              <button 
                className="h-[46px] w-[130px] rounded-[100px] bg-white text-black font-semibold transition-all hover:bg-[#FF9C4B] hover:text-white"
                style={{ fontFamily: 'Arial', fontSize: '16px' }}
              >
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-screen w-full min-h-[1040px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/heroimg.png"
            alt="Hero Background"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative flex h-full items-center justify-center">
          <div className="text-center max-w-[800px] mx-auto px-6" style={{ marginTop: '315px' }}>
            {/* Badge */}
            <div className="mb-6 flex justify-center">
              <span 
                className="inline-flex items-center text-white font-semibold"
                style={{
                  width: '310px',
                  height: '46px',
                  gap: '10px',
                  borderRadius: '20px',
                  paddingTop: '11px',
                  paddingRight: '17px',
                  paddingBottom: '11px',
                  paddingLeft: '17px',
                  backgroundColor: '#FFFFFF1A',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  fontFamily: 'Arial',
                  fontSize: '14px'
                }}
              >
                <span 
                  className="bg-[#FF9C4B]"
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '20px',
                    flexShrink: 0
                  }}
                />
                Instant Activations in Within Minutes.
              </span>
            </div>

            {/* Main Heading */}
            <h1 
              className="text-white mb-6 mx-auto"
              style={{
                fontFamily: 'Arial',
                fontWeight: 700,
                fontSize: '72px',
                lineHeight: '82px',
                letterSpacing: '-3.72px',
                textAlign: 'center',
                maxWidth: '750px'
              }}
            >
              Your Business phone line, ready in minutes
            </h1>

            {/* Paragraph */}
            <p 
              className="text-white/80 mb-8 mx-auto"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '28px',
                letterSpacing: '-0.16px',
                textAlign: 'center',
                maxWidth: '720px'
              }}
            >
              Buy a Nigerian number, get instant SIP credentials, and start taking calls. Use any deskphone or softphone app. Simple dashboard for call logs and status.
            </p>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-[17px]">
              <Link href="/register">
                <button 
                  className="h-[64px] w-[260px] rounded-[100px] bg-[#FF9C4B] text-white font-semibold transition-all hover:bg-white hover:text-black flex items-center justify-center gap-2"
                  style={{ fontFamily: 'Arial', fontSize: '18px' }}
                >
                  Get your Number
                  <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
              <Link href="/login">
                <button 
                  className="h-[64px] w-[200px] rounded-[100px] bg-white text-black font-semibold transition-all hover:bg-[#FF9C4B] hover:text-white"
                  style={{ fontFamily: 'Arial', fontSize: '18px' }}
                >
                  Log in Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Business Tagline Section */}
      <section className="bg-neutral-950 py-16">
        <div className="mx-auto flex flex-col items-center" style={{ width: '960px', gap: '20px' }}>
          {/* Main Text */}
          <h2 
            className="text-white text-center"
            style={{
              fontFamily: 'Arial',
              fontWeight: 400,
              fontSize: '18px',
              lineHeight: '24px',
              letterSpacing: '-0.16px',
              width: '100%'
            }}
          >
            Business calling, made simple
          </h2>

          {/* Check Items - All in One Line */}
          <div 
            className="flex items-center justify-center"
            style={{
              width: '100%',
              gap: '17px'
            }}
          >
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="4 4" strokeDashoffset="14"/>
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="14 14"/>
                <path d="M6 10L9 13L14 8" stroke="#A8A8A8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span 
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px',
                  color: '#A8A8A8'
                }}
              >
                Nigerian business numbers
              </span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="4 4" strokeDashoffset="14"/>
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="14 14"/>
                <path d="M6 10L9 13L14 8" stroke="#A8A8A8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span 
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px',
                  color: '#A8A8A8'
                }}
              >
                Instant SIP credentials
              </span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="4 4" strokeDashoffset="14"/>
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="14 14"/>
                <path d="M6 10L9 13L14 8" stroke="#A8A8A8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span 
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px',
                  color: '#A8A8A8'
                }}
              >
                Works with any SIP device
              </span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="4 4" strokeDashoffset="14"/>
                <circle cx="10" cy="10" r="9" stroke="#A8A8A8" strokeWidth="1.5" strokeDasharray="14 14"/>
                <path d="M6 10L9 13L14 8" stroke="#A8A8A8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span 
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px',
                  color: '#A8A8A8'
                }}
              >
                Dashboard & call logs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-neutral-950 py-24">
        <div className="mx-auto" style={{ width: '1528px', paddingLeft: '100px', paddingRight: '100px' }}>
          <div className="mx-auto flex flex-col items-center" style={{ width: '706px', gap: '15px', marginBottom: '56px' }}>
            <h2 
              className="text-white text-center"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '52px',
                lineHeight: '60px',
                letterSpacing: '-3.12px'
              }}
            >
              Three simple steps to your business line
            </h2>
            <p 
              className="text-white text-center"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '24px',
                letterSpacing: '-0.16px'
              }}
            >
              Get started with your Nigerian business number in minutes. Our streamlined process makes it easy to set up your professional phone line without any technical hassle.
            </p>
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
