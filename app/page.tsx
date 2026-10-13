import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import FAQSection from "@/components/faq-section";
import {
  Phone,
  CreditCard,
  Settings,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Zap,
  Calendar,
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
    <main className="min-h-screen overflow-x-clip font-sans" style={{ backgroundColor: '#000' }}>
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
      <section className="py-16" style={{ backgroundColor: '#000' }}>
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
      <section id="how" className="py-24" style={{ backgroundColor: '#000' }}>
        <div className="mx-auto" style={{ maxWidth: '1728px', paddingLeft: '100px', paddingRight: '100px' }}>
          {/* Header Section */}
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
              Everything you need for seamless business calls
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
              GramVoice Deskphone makes business communication simple with reliable internet calling, crystal-clear conversations, and the tools you need to stay connected with your customers and team.
            </p>
          </div>

          {/* Main Card with Image */}
          <div 
            className="relative overflow-hidden flex items-end mx-auto"
            style={{
              width: '1528px',
              height: '559px',
              borderRadius: '24px',
              backgroundColor: '#0D0D10'
            }}
          >
            {/* Text Content - Left Side */}
            <div 
              style={{
                width: '416px',
                position: 'absolute',
                top: '120px',
                left: '70px',
                gap: '30px',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Badge */}
              <div>
                <span 
                  className="inline-flex items-center justify-center text-white font-semibold"
                  style={{
                    width: '155px',
                    height: '30px',
                    gap: '10px',
                    borderRadius: '100px',
                    paddingTop: '4px',
                    paddingRight: '14px',
                    paddingBottom: '4px',
                    paddingLeft: '14px',
                    backgroundColor: '#FF9C4B',
                    fontFamily: 'Arial',
                    fontSize: '12px'
                  }}
                >
                  Overview of Interface
                </span>
              </div>

              {/* Main Heading */}
              <h3 
                className="text-white"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '48px',
                  lineHeight: '50px',
                  letterSpacing: '-1px',
                  width: '416px',
                  height: '150px'
                }}
              >
                Your entire communication overview.
              </h3>

              {/* Paragraph */}
              <p 
                className="text-white/80"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '18px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px',
                  width: '416px',
                  height: '96px'
                }}
              >
                Get a clear view of your calls, contacts, and communication activity—all in one place. Track your progress and manage your business communications effortlessly from your dashboard.
              </p>
            </div>

            {/* Image - Right Side, positioned as square */}
            <div 
              className="absolute"
              style={{
                width: '724px',
                height: '570px',
                top: '47px',
                left: '824px',
                borderRadius: '18.77px',
                border: '10px solid rgba(255, 255, 255, 0.05)',
                overflow: 'hidden'
              }}
            >
              <Image
                src="/overview.png"
                alt="Dashboard Overview"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Smaller Cards Row */}
          <div 
            className="flex mx-auto mt-[56px]"
            style={{
              width: '1528px',
              height: '253px',
              gap: '10px'
            }}
          >
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="relative"
                style={{
                  width: '501px',
                  height: '253px',
                  borderRadius: '16px',
                  backgroundColor: '#0D0D10',
                  padding: '0'
                }}
              >
                <div 
                  style={{
                    position: 'absolute',
                    top: '34.5px',
                    left: '30px',
                    width: '421.23px',
                    height: '180px',
                    gap: '18px',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF9C4B] to-[#FF9C4B]/80 text-neutral-950 shadow-glow-sm" style={{ flexShrink: 0 }}>
                    <s.icon className="h-6 w-6" />
                  </div>

                  {/* Text Content */}
                  <div 
                    style={{
                      width: '421.23px',
                      height: '99px',
                      gap: '16px',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    {/* Heading */}
                    <h3 
                      className="text-white"
                      style={{
                        fontFamily: 'Arial',
                        fontWeight: 400,
                        fontSize: '24px',
                        lineHeight: '36px',
                        letterSpacing: '-0.16px'
                      }}
                    >
                      {s.title}
                    </h3>

                    {/* Paragraph */}
                    <p 
                      className="text-white/70"
                      style={{
                        fontFamily: 'Arial',
                        fontWeight: 400,
                        fontSize: '17px',
                        lineHeight: '24px',
                        letterSpacing: '-0.16px'
                      }}
                    >
                      {s.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24" style={{ backgroundColor: '#000' }}>
        <div className="mx-auto" style={{ maxWidth: '1728px', paddingLeft: '164px', paddingRight: '164px' }}>
          {/* Header */}
          <div 
            className="mx-auto flex flex-col items-center"
            style={{
              width: '839.95px',
              gap: '14px',
              marginBottom: '50px'
            }}
          >
            <h2 
              className="text-white text-center mx-auto"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '52px',
                lineHeight: '60px',
                letterSpacing: '-3.12px',
                width: '514px',
                height: '133px'
              }}
            >
              Your Business Number Is Just 4 Steps Away
            </h2>
            <p 
              className="text-white/80 text-center mx-auto"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '24px',
                letterSpacing: '-0.16px',
                width: '458px',
                height: '47px'
              }}
            >
              From choosing your Nigerian business number to making your first call, get your SIP account up and running in minutes.
            </p>
          </div>

          {/* Steps Container */}
          <div 
            className="relative mx-auto"
            style={{
              width: '1400px',
              height: '358px'
            }}
          >
            {/* Steps Row */}
            <div 
              className="absolute flex items-end justify-between"
              style={{
                width: '100%',
                bottom: '0'
              }}
            >
              {/* Step 1 - Lowest */}
              <div style={{ width: '332px', height: '190px', marginBottom: '0', position: 'relative' }}>
                <div className="mb-4 flex justify-end">
                  <span 
                    className="inline-block text-white font-semibold text-center"
                    style={{
                      backgroundColor: '#0D0D10',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontFamily: 'Arial',
                      fontSize: '14px'
                    }}
                  >
                    Step 1
                  </span>
                </div>
                <h3 
                  className="text-white mb-2"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '30px',
                    lineHeight: '32.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Choose your number
                </h3>
                <p 
                  className="text-white/70"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '15px',
                    lineHeight: '22.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Browse available Nigerian DID numbers and pick one that fits your business.
                </p>
              </div>

              {/* Separator 1 */}
              <div 
                style={{
                  width: '2px',
                  height: '190px',
                  background: 'linear-gradient(180deg, #67676A 0%, rgba(255, 145, 15, 0.5) 100%)',
                  marginBottom: '0'
                }}
              />

              {/* Step 2 - 46px higher */}
              <div style={{ width: '332px', height: '190px', marginBottom: '46px', position: 'relative' }}>
                <div className="mb-4 flex justify-end">
                  <span 
                    className="inline-block text-white font-semibold text-center"
                    style={{
                      backgroundColor: '#0D0D10',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontFamily: 'Arial',
                      fontSize: '14px'
                    }}
                  >
                    Step 2
                  </span>
                </div>
                <h3 
                  className="text-white mb-2"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '30px',
                    lineHeight: '32.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Complete payment
                </h3>
                <p 
                  className="text-white/70"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '15px',
                    lineHeight: '22.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Simple checkout — your SIP account is created instantly after payment.
                </p>
              </div>

              {/* Separator 2 */}
              <div 
                style={{
                  width: '2px',
                  height: '190px',
                  background: 'linear-gradient(180deg, #67676A 0%, rgba(255, 145, 15, 0.5) 100%)',
                  marginBottom: '46px'
                }}
              />

              {/* Step 3 - 112px higher (46+66) */}
              <div style={{ width: '332px', height: '190px', marginBottom: '112px', position: 'relative' }}>
                <div className="mb-4 flex justify-end">
                  <span 
                    className="inline-block text-white font-semibold text-center"
                    style={{
                      backgroundColor: '#0D0D10',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontFamily: 'Arial',
                      fontSize: '14px'
                    }}
                  >
                    Step 3
                  </span>
                </div>
                <h3 
                  className="text-white mb-2"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '30px',
                    lineHeight: '32.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Configure & connect
                </h3>
                <p 
                  className="text-white/70"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '15px',
                    lineHeight: '22.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Get your SIP credentials and setup instructions. Works with any deskphone or softphone app.
                </p>
              </div>

              {/* Separator 3 */}
              <div 
                style={{
                  width: '2px',
                  height: '190px',
                  background: 'linear-gradient(180deg, #67676A 0%, rgba(255, 145, 15, 0.5) 100%)',
                  marginBottom: '112px'
                }}
              />

              {/* Step 4 - Highest (168px higher = 46+66+56) */}
              <div style={{ width: '332px', height: '190px', marginBottom: '168px', position: 'relative' }}>
                <div className="mb-4 flex justify-end">
                  <span 
                    className="inline-block text-white font-semibold text-center"
                    style={{
                      backgroundColor: '#0D0D10',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontFamily: 'Arial',
                      fontSize: '14px'
                    }}
                  >
                    Step 4
                  </span>
                </div>
                <h3 
                  className="text-white mb-2"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '30px',
                    lineHeight: '32.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Start making calls
                </h3>
                <p 
                  className="text-white/70"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '15px',
                    lineHeight: '22.4px',
                    letterSpacing: '0px'
                  }}
                >
                  Connect your device and start making and receiving business calls with your new number.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24" style={{ backgroundColor: '#000' }}>
        <div 
          className="mx-auto flex flex-col"
          style={{
            maxWidth: '1728px',
            paddingLeft: '100px',
            paddingRight: '100px',
            gap: '74px'
          }}
        >
          {/* Main Heading */}
          <h2 
            className="text-white text-center mx-auto"
            style={{
              fontFamily: 'Arial',
              fontWeight: 400,
              fontSize: '52px',
              lineHeight: '60px',
              letterSpacing: '-3.12px',
              width: '1528px',
              height: '133px'
            }}
          >
            Supported by many<br />businesses in Nigeria
          </h2>

          {/* Content Layout */}
          <div 
            className="flex gap-[30px]"
            style={{
              width: '1528px'
            }}
          >
            {/* Left Side - Review and Stats */}
            <div 
              className="flex flex-col gap-[30px]"
              style={{
                width: '803px'
              }}
            >
              {/* Review Card */}
              <div 
                className="relative"
                style={{
                  width: '803px',
                  height: '442px',
                  borderRadius: '24px',
                  backgroundColor: '#0D0D10',
                  boxShadow: '0px 24px 24px 0px #0000004D',
                  backdropFilter: 'blur(14px)'
                }}
              >
                {/* Review Text */}
                <p 
                  className="text-white absolute"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '24px',
                    lineHeight: '36px',
                    letterSpacing: '-0.16px',
                    width: '671px',
                    height: '144px',
                    top: '121px',
                    left: '60px'
                  }}
                >
                  “Since we started using the deskphone, staying connected with our customers has become much easier. The setup was straightforward, call quality has been reliable, and it has helped us handle our business communications more professionally.”
                </p>

                {/* Reviewer Info */}
                <div 
                  className="absolute"
                  style={{
                    top: '325px',
                    left: '60px',
                    width: '167px',
                    height: '75px'
                  }}
                >
                  <h4 
                    className="text-white"
                    style={{
                      fontFamily: 'Arial',
                      fontWeight: 400,
                      fontSize: '24px',
                      lineHeight: '36px',
                      letterSpacing: '-0.16px'
                    }}
                  >
                    Emekar Okafor
                  </h4>
                  <p 
                    className="text-white/70"
                    style={{
                      fontFamily: 'Arial',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '18px',
                      letterSpacing: '-0.28px',
                      width: '167px',
                      height: '39px'
                    }}
                  >
                   CEO, Crestline Ventures · Uyo, Akwa Ibom
                  </p>
                </div>

                {/* Company Logo */}
                <div 
                  className="absolute flex items-center justify-center"
                  style={{
                    width: '131px',
                    height: '46.79px',
                    top: '330.5px',
                    left: '612px'
                  }}
                >
                  <span className="text-white/50 text-sm font-semibold">CRESTLIN</span>
                </div>
              </div>

              {/* Stats Cards Row */}
              <div className="flex gap-[30px]" style={{ width: '803px' }}>
                {/* Stats Card - 500+ */}
                <div 
                  className="relative"
                  style={{
                    width: '386.5px',
                    height: '216px',
                    borderRadius: '24px',
                    backgroundColor: '#0D0D10'
                  }}
                >
                  {/* Badge */}
                  <div 
                    className="absolute flex items-center justify-center"
                    style={{
                      width: '169px',
                      height: '30px',
                      top: '35px',
                      left: '194px',
                      borderRadius: '100px',
                      backgroundColor: '#FAF6F3'
                    }}
                  >
                    <span 
                      className="text-black font-semibold"
                      style={{
                        fontFamily: 'Arial',
                        fontSize: '12px'
                      }}
                    >
                      Businesses served
                    </span>
                  </div>

                  {/* Stat Number */}
                  <div 
                    className="absolute"
                    style={{
                      left: '62.63px',
                      top: '78px'
                    }}
                  >
                    <h3 
                      className="text-white"
                      style={{
                        fontFamily: 'Arial',
                        fontWeight: 400,
                        fontSize: '52px',
                        lineHeight: '60px',
                        letterSpacing: '-3.12px'
                      }}
                    >
                      500+
                    </h3>
                    <p 
                      className="text-white/70"
                      style={{
                        fontFamily: 'Arial',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '24px',
                        letterSpacing: '-0.28px'
                      }}
                    >
                      Active business accounts
                    </p>
                  </div>
                </div>

                {/* Stats Card - 99.9% */}
                <div 
                  className="relative"
                  style={{
                    width: '386.5px',
                    height: '216px',
                    borderRadius: '24px',
                    backgroundColor: '#0D0D10'
                  }}
                >
                  {/* Badge */}
                  <div 
                    className="absolute flex items-center justify-center"
                    style={{
                      width: '169px',
                      height: '30px',
                      top: '35px',
                      left: '194px',
                      borderRadius: '100px',
                      backgroundColor: '#FAF6F3'
                    }}
                  >
                    <span 
                      className="text-black font-semibold"
                      style={{
                        fontFamily: 'Arial',
                        fontSize: '12px'
                      }}
                    >
                      Uptime guarantee
                    </span>
                  </div>

                  {/* Stat Number */}
                  <div 
                    className="absolute"
                    style={{
                      left: '62.63px',
                      top: '78px'
                    }}
                  >
                    <h3 
                      className="text-white"
                      style={{
                        fontFamily: 'Arial',
                        fontWeight: 400,
                        fontSize: '52px',
                        lineHeight: '60px',
                        letterSpacing: '-3.12px'
                      }}
                    >
                      99.9%
                    </h3>
                    <p 
                      className="text-white/70"
                      style={{
                        fontFamily: 'Arial',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '24px',
                        letterSpacing: '-0.28px'
                      }}
                    >
                      Reliable service availability
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Image */}
            <div 
              className="relative overflow-hidden"
              style={{
                width: '695px',
                height: '688px',
                borderRadius: '24px',
                border: '0.5px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <Image
                src="/fly.png"
                alt="Communication"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing CTA Section */}
      <section className="py-24" style={{ backgroundColor: '#000' }}>
        <div 
          className="mx-auto"
          style={{
            maxWidth: '1728px',
            paddingLeft: '100px',
            paddingRight: '100px'
          }}
        >
          <div 
            className="relative"
            style={{
              width: '1528px',
              height: '869px',
              borderRadius: '24px',
              backgroundColor: '#0D0D10',
              overflow: 'hidden'
            }}
          >
            {/* Text Content */}
            <div 
              className="absolute"
              style={{
                width: '690px',
                top: '100px',
                left: '418px',
                gap: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              <h2 
                className="text-white text-center"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '56px',
                  lineHeight: '53px',
                  letterSpacing: '-2.52px'
                }}
              >
                Get a Business deskphone for as low as <span className="text-[#FF9C4B]">₦25,000.00</span>/month
              </h2>
            </div>

            {/* Overview Image */}
            <div 
              className="absolute"
              style={{
                width: '1269px',
                height: '570px',
                top: '322px',
                left: '128px',
                borderRadius: '18.77px',
                border: '10px solid #16171966',
                backdropFilter: 'blur(369.75px)',
                boxShadow: `
                  0px 670.06px 670.06px 0px #00000042,
                  0px 1509.05px 906.55px 0px #00000026,
                  0px 2684px 1073.6px 0px #0000000A,
                  0px 4193.05px 1174.95px 0px #00000003,
                  0px 7.51px 7.51px 0px #00000040
                `,
                overflow: 'hidden'
              }}
            >
              <Image
                src="/overview.png"
                alt="Dashboard Overview"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Blog Section */}
      <section className="py-24" style={{ backgroundColor: '#000' }} id="blogs">
        <div 
          className="mx-auto flex flex-col"
          style={{
            maxWidth: '1728px',
            paddingLeft: '99px',
            paddingRight: '97px',
            gap: '50px'
          }}
        >
          {/* Header with Title and Button */}
          <div 
            className="flex items-start justify-between"
            style={{
              width: '1531.92px',
              height: '127px'
            }}
          >
            {/* Left - Title and Description */}
            <div>
              <h2 
                className="text-white"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '52px',
                  lineHeight: '60px',
                  letterSpacing: '-3.12px',
                  width: '630.5px',
                  height: '60px'
                }}
              >
                Recent blog updates
              </h2>
              <p 
                className="text-white/70 mt-3"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Discover how GramVoice Deskphone helps businesses simplify communication, manage customer calls, and create a more professional calling experience.
              </p>
            </div>

            {/* Right - Button */}
            <Link href="/blogs">
              <button 
                className="bg-white text-black font-semibold transition-all hover:bg-[#FF9C4B] hover:text-white"
                style={{
                  width: '226px',
                  height: '58px',
                  borderRadius: '100px',
                  fontFamily: 'Arial',
                  fontSize: '16px'
                }}
              >
                See All Blogs
              </button>
            </Link>
          </div>

          {/* Blog Posts Grid */}
          <div 
            className="flex"
            style={{
              width: '1530px',
              height: '476px',
              gap: '51px'
            }}
          >
            {/* Blog Post 1 */}
            <div 
              className="relative"
              style={{
                width: '476px',
                height: '476px'
              }}
            >
              {/* Image */}
              <div 
                className="absolute overflow-hidden"
                style={{
                  width: '449px',
                  height: '314px',
                  top: '19px',
                  left: '13px',
                  borderRadius: '12px'
                }}
              >
                <Image
                  src="/blog1.png"
                  alt="Blog post"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Date Tag */}
              <div 
                className="absolute flex items-center justify-center gap-1"
                style={{
                  width: '135px',
                  height: '28px',
                  top: '372px',
                  left: '13px',
                  borderRadius: '100px',
                  backgroundColor: '#0C0C0F'
                }}
              >
                <Calendar className="h-3 w-3 text-white/70" />
                <span 
                  className="text-white/70 text-sm"
                  style={{
                    fontFamily: 'Arial',
                    fontSize: '12px'
                  }}
                >
                  Oct 10, 2026
                </span>
              </div>

              {/* Title */}
              <h3 
                className="text-white absolute"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '30px',
                  letterSpacing: '-0.4px',
                  width: '426px',
                  height: '58px',
                  top: '417px',
                  left: '13px'
                }}
              >
                Why Your Business Needs a Smarter and More Efficient Way to Handle Calls.
              </h3>
            </div>

            {/* Blog Post 2 */}
            <div 
              className="relative"
              style={{
                width: '476px',
                height: '476px'
              }}
            >
              {/* Image */}
              <div 
                className="absolute overflow-hidden"
                style={{
                  width: '449px',
                  height: '314px',
                  top: '19px',
                  left: '13px',
                  borderRadius: '12px'
                }}
              >
                <Image
                  src="/blog2.png"
                  alt="Blog post"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Date Tag */}
              <div 
                className="absolute flex items-center justify-center gap-1"
                style={{
                  width: '135px',
                  height: '28px',
                  top: '372px',
                  left: '13px',
                  borderRadius: '100px',
                  backgroundColor: '#0C0C0F'
                }}
              >
                <Calendar className="h-3 w-3 text-white/70" />
                <span 
                  className="text-white/70 text-sm"
                  style={{
                    fontFamily: 'Arial',
                    fontSize: '12px'
                  }}
                >
                  Oct 10, 2026
                </span>
              </div>

              {/* Title */}
              <h3 
                className="text-white absolute"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '30px',
                  letterSpacing: '-0.4px',
                  width: '426px',
                  height: '58px',
                  top: '417px',
                  left: '13px'
                }}
              >
                Work Smarter and Stay Connected with a Deskphone Built for Modern Businesses.
              </h3>
            </div>

            {/* Blog Post 3 */}
            <div 
              className="relative"
              style={{
                width: '476px',
                height: '476px'
              }}
            >
              {/* Image */}
              <div 
                className="absolute overflow-hidden"
                style={{
                  width: '449px',
                  height: '314px',
                  top: '19px',
                  left: '13px',
                  borderRadius: '12px'
                }}
              >
                <Image
                  src="/blog3.png"
                  alt="Blog post"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Date Tag */}
              <div 
                className="absolute flex items-center justify-center gap-1"
                style={{
                  width: '135px',
                  height: '28px',
                  top: '372px',
                  left: '13px',
                  borderRadius: '100px',
                  backgroundColor: '#0C0C0F'
                }}
              >
                <Calendar className="h-3 w-3 text-white/70" />
                <span 
                  className="text-white/70 text-sm"
                  style={{
                    fontFamily: 'Arial',
                    fontSize: '12px'
                  }}
                >
                  Oct 10, 2026
                </span>
              </div>

              {/* Title */}
              <h3 
                className="text-white absolute"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '30px',
                  letterSpacing: '-0.4px',
                  width: '426px',
                  height: '58px',
                  top: '417px',
                  left: '13px'
                }}
              >
                How Small Businesses Can Deliver Better Customer Experiences Through Smarter Communication.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="relative w-full overflow-hidden"
        style={{
          height: '549px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          marginTop: '96px'
        }}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/cta.png"
            alt="CTA Background"
            fill
            className="object-cover"
          />
        </div>

        {/* Animated Stars */}
        <div className="absolute inset-0">
          {/* Generate multiple stars */}
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white animate-pulse"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 3 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                opacity: Math.random() * 0.7 + 0.3,
                animationDelay: Math.random() * 3 + 's',
                animationDuration: Math.random() * 3 + 2 + 's',
              }}
            />
          ))}
        </div>

        {/* Content Container - Centered */}
        <div className="relative h-full flex items-center justify-center">
          <div className="relative" style={{ width: '1737px', height: '549px' }}>
            {/* Main Heading */}
            <h2 
              className="text-white text-center absolute"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '62px',
                lineHeight: '70px',
                letterSpacing: '-3.72px',
                width: '582.2px',
                height: '157px',
                top: '61px',
                left: '577.42px'
              }}
            >
              Ready for your business phone line?
            </h2>

            {/* Paragraph */}
            <p 
              className="text-white/80 text-center absolute"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '24px',
                letterSpacing: '-0.16px',
                width: '648px',
                height: '47px',
                top: '230px',
                left: '545px'
              }}
            >
              Get your Nigerian number and SIP credentials in minutes, with no hardware required. Set up your business phone system effortlessly and start making and receiving calls from anywhere.
            </p>

            {/* Button */}
            <Link href="/register">
              <button 
                className="absolute bg-[#FF9C4B] text-white font-semibold transition-all hover:bg-white hover:text-black"
                style={{
                  width: '232.81px',
                  height: '58px',
                  top: '318px',
                  left: '752.01px',
                  borderRadius: '7px',
                  fontFamily: 'Arial',
                  fontSize: '16px'
                }}
              >
                Get Started Now
              </button>
            </Link>

            {/* List Items */}
            <div 
              className="absolute flex items-center"
              style={{
                width: '582.1px',
                height: '30px',
                top: '431px',
                left: '577px',
                gap: '20px'
              }}
            >
              {/* Item 1 */}
              <div className="flex items-center gap-2">
                <span 
                  className="text-[#FF9C4B]"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#FF9C4B',
                    display: 'inline-block'
                  }}
                />
                <span 
                  className="text-white"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '30px',
                    letterSpacing: '-0.6px',
                    width: '204px',
                    height: '30px'
                  }}
                >
                  Nigerian Business Number
                </span>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-2">
                <span 
                  className="text-[#FF9C4B]"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#FF9C4B',
                    display: 'inline-block'
                  }}
                />
                <span 
                  className="text-white"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '30px',
                    letterSpacing: '-0.6px',
                    height: '30px'
                  }}
                >
                  SIP Credentials
                </span>
              </div>

              {/* Item 3 */}
              <div className="flex items-center gap-2">
                <span 
                  className="text-[#FF9C4B]"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#FF9C4B',
                    display: 'inline-block'
                  }}
                />
                <span 
                  className="text-white"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '30px',
                    letterSpacing: '-0.6px',
                    height: '30px'
                  }}
                >
                  Dashboard & Call Logs
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Footer */}
      <footer className="border-t border-neutral-800/50 py-16" style={{ backgroundColor: '#000' }}>
        <div 
          className="relative mx-auto"
          style={{
            width: '1528px',
            height: '227px',
            paddingLeft: '0',
            paddingRight: '0'
          }}
        >
          {/* Left Side - Contact Info */}
          <div 
            className="absolute flex flex-col"
            style={{
              width: '314px',
              height: '198px',
              top: '0',
              left: '0',
              gap: '20px'
            }}
          >
            {/* Logo */}
            <div style={{ width: '118px', height: '34px' }}>
              <Image
                src="/nav-logo.png"
                alt="Gramvoice"
                width={118}
                height={34}
                className="object-contain"
                style={{ width: '118px', height: '34px' }}
              />
            </div>

            {/* Tagline */}
            <p 
              className="text-white/70"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '24px',
                letterSpacing: '-0.16px'
              }}
            >
              Your business deserves its own phone line.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/70 hover:text-[#FF9C4B] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="text-white/70 hover:text-[#FF9C4B] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </a>
              <a href="#" className="text-white/70 hover:text-[#FF9C4B] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="text-white/70 hover:text-[#FF9C4B] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>

            {/* Copyright */}
            <p 
              className="text-white/50"
              style={{
                fontFamily: 'Arial',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '24px',
                letterSpacing: '-0.16px'
              }}
            >
              © 2026 GramVoice Deskphone. All rights reserved.
            </p>
          </div>

          {/* Right Side - Quick Links */}
          <div 
            className="absolute flex"
            style={{
              width: '745px',
              height: '224px',
              top: '2px',
              left: '785px',
              gap: '139px'
            }}
          >
            {/* Quick Link Column */}
            <div className="flex flex-col gap-4">
              <h3 
                className="text-white font-semibold"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Quick Link
              </h3>
              <a 
                href="#" 
                className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Home
              </a>
              <a 
                href="#features" 
                className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Features
              </a>
              <a 
                href="#about" 
                className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                About
              </a>
              <a 
                href="#blogs" 
                className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Blog
              </a>
              <a 
                href="#contact" 
                className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Contact Us
              </a>
            </div>

            {/* Legal Column */}
            <div className="flex flex-col gap-4">
              <h3 
                className="text-white font-semibold"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Legal
              </h3>
              <a 
                href="#" 
                className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Terms & Condition
              </a>
              <a 
                href="#" 
                className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Privacy Policy
              </a>
            </div>

            {/* Our Office Column */}
            <div className="flex flex-col gap-4">
              <h3 
                className="text-white font-semibold"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                Our Office
              </h3>
              <p 
                className="text-white/70"
                style={{
                  fontFamily: 'Arial',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '24px',
                  letterSpacing: '-0.16px'
                }}
              >
                10b Ikot Abasi street, Uyo, Akwa Ibom State
              </p>
              <div className="flex flex-col gap-2 mt-2">
                <h4 
                  className="text-white font-semibold"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '24px',
                    letterSpacing: '-0.16px'
                  }}
                >
                  Our Phone
                </h4>
                <a 
                  href="tel:+2347234569418"
                  className="text-white/70 hover:text-[#FF9C4B] transition-colors"
                  style={{
                    fontFamily: 'Arial',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '24px',
                    letterSpacing: '-0.16px'
                  }}
                >
                  +117 2345 69418
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
