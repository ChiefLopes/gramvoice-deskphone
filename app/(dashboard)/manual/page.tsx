"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, ChevronDown } from "lucide-react";
import PageHeader from "@/components/dashboard/page-header";
import { CopyField } from "@/components/ui/copy-field";
import { api } from "@/lib/api";
import type { OwnedNumber } from "@/lib/types";

const arial = { fontFamily: "Arial, Helvetica, sans-serif" };
const card = "rounded-[20px] bg-[#16171B] p-4 sm:p-6";

function Badge({ n }: { n: number | string }) {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B] text-[13px] font-bold text-black">
      {n}
    </span>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${card} scroll-mt-6`}>
      <h2 className="text-[17px] font-bold text-white sm:text-[20px]" style={arial}>{title}</h2>
      {intro && <p className="mt-1 text-[12px] leading-5 text-neutral-400 sm:text-[14px] sm:leading-6" style={arial}>{intro}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Warning({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl border border-[#FF9C4B]/40 bg-[#FF9C4B]/10 p-4 text-[13px] leading-5 text-[#ffd2a8]">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9C4B]" />
      <div>{children}</div>
    </div>
  );
}

function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="flex flex-col gap-4">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3 text-[12px] leading-5 text-neutral-300 sm:text-[14px] sm:leading-6" style={arial}>
          <Badge n={i + 1} />
          <span className="pt-0.5">{s}</span>
        </li>
      ))}
    </ol>
  );
}

// ---- The printed guide, reproduced -----------------------------------------
// Text and drawings are from Grandstream's GRP2601/GRP2601P Quick Installation
// Guide (our hardware partner). Drawings live in /public/manual.

function H({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2 text-[17px] font-black sm:mb-3 sm:text-[24px] uppercase tracking-tight text-black" style={{ fontFamily: "Arial Black, Arial, sans-serif" }}>
      {children}
    </h2>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 mt-4 text-[14px] font-bold leading-5 text-black sm:mt-5 sm:text-[17px]">{children}</h3>;
}

function Figure({ src, alt, w, h, className = "" }: { src: string; alt: string; w: number; h: number; className?: string }) {
  return <Image src={src} alt={alt} width={w} height={h} className={`h-auto w-full ${className}`} sizes="100vw" />;
}

function Num({ items }: { items: ReactNode[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-5 text-[12px] leading-5 sm:space-y-2.5 sm:pl-6 sm:text-[14px] sm:leading-6 marker:font-normal">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ol>
  );
}

function Page({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-mt-6 rounded-[6px] bg-white p-4 text-black shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:p-8" style={arial}>
      {children}
    </div>
  );
}

function Guide() {
  return (
    <div className="flex w-full flex-col gap-6">
      {/* Spread 1: precautions, overview, package */}
      <Page id="box">
        <H>Precautions:</H>
        <p className="text-[12px] leading-[18px] sm:text-[13px] sm:leading-5">
          <strong>WARNING:</strong> Please DO NOT power cycle the GRP2601/GRP2601P during system boot up or firmware upgrade.
          You may corrupt firmware images and cause the unit to malfunction.
        </p>
        <p className="mt-3 text-[12px] leading-[18px] sm:text-[13px] sm:leading-5">
          <strong>WARNING:</strong> Use only the power adapter included in the GRP2601 package. Using an alternative
          non-qualified power adapter may possibly damage the unit.
        </p>

        <div className="mt-5 sm:mt-6">
          <H>Overview:</H>
          <p className="text-[12px] leading-[18px] sm:text-[13px] sm:leading-5">
            Part of the GRP series of Carrier-Grade IP Phones, the GRP2601 is an essential 2-line model designed with
            zero-touch provisioning for mass deployment and easy management. It features a sleek design and a suite of
            next-generation features including 3-way voice conferencing to maximize productivity, EHS support for
            Plantronics &amp; Jabra &amp; Sennheiser headsets and multi-language support. The GRP series includes
            carrier-grade security features, including secure boot, dual firmware images and encrypted data storage.
          </p>
        </div>

        <div className="mt-5 sm:mt-6">
          <H>Package contents:</H>
          <Figure src="/manual/package.png" alt="Package contents: phone, handset, stand, Ethernet cable, 5V power adapter, phone cord, quick installation guide" w={1200} h={600} />
        </div>
      </Page>

      {/* Spread 2: setup */}
      <Page id="phone">
        <H>Phone setup:</H>
        <Figure src="/manual/rear.png" alt="Back of the phone: Kensington lock, PC port, power, LAN port, handset port, headset port, wall mount and phone stand" w={1245} h={480} />

        <Sub>Installing the phone (Wall Mount *sold separately):</Sub>
        <Num
          items={[
            "Attach the wall mount spacers to the slot for wall mount spacers on the back of the phone.",
            "Attach the phone to the wall via the wall mount hole.",
            "Pull out the tab from the handset cradle (See figure below).",
            "Rotate the tab and plug it back into the slot with the extension up to hold the handset while the phone is mounted on the wall (See figure below).",
          ]}
        />
        <Figure src="/manual/wall-mount.png" alt="Wall mounting and the handset rest tab" w={1230} h={398} className="mt-3" />

        <Sub>Installing the phone (Phone Stand):</Sub>
        <p className="text-[12px] leading-5 sm:text-[14px] sm:leading-6">
          For installing the phone on the table with the phone stand, attach the phone stand to the bottom of the phone
          where there is a slot for the phone stand. (Upper half, bottom part).
        </p>
        <Figure src="/manual/stand.png" alt="Attaching the phone stand" w={1230} h={345} className="mt-3" />
      </Page>

      {/* Spread 3: connecting + description */}
      <Page id="connect">
        <H>Connecting the phone:</H>
        <p className="mb-3 text-[12px] sm:text-[14px]">To setup the GRP2601/GRP2601P, follow the steps below:</p>
        <Num
          items={[
            "Connect the handset and main phone case with the phone cord.",
            "Connect the LAN port of the phone to the RJ-45 socket of a hub/switch or a router (LAN side of the router) using the Ethernet cable.",
            "Connect the 5V DC output plug to the power jack on the phone; plug the power adapter into an electrical outlet. If PoE switch is used in step 3, this step could be skipped (For GRP2601P).",
            "The LCD will display Grandstream logo. Before continuing, please wait for the date/time display to show up.",
            "Using the phone embedded web server or keypad configuration menu, you can further configure the phone using either a static IP or DHCP.",
          ]}
        />
        <div className="mt-5 sm:mt-6">
          <H>Phone description:</H>
          <Figure src="/manual/buttons.png" alt="Front of the phone with labelled keys" w={1215} h={600} />
        </div>
      </Page>

      <Page id="config">
        <H>Phone configuration:</H>
        <Sub>Configure the GRP2601/GRP2601P using a Web Browser:</Sub>
        <Num
          items={[
            "Ensure your phone is powered up and connected to the Internet.",
            "Press the \u201cUP\u201d button to display the IP address.",
            "Type the phone\u2019s IP address in your PC browser.",
            "Enter admin\u2019s username and password to access the configuration menu. (The factory default username is \u201cadmin\u201d while the default random password can be found on the sticker at the back of the unit).",
          ]}
        />
        <Sub>Configure the GRP2601/GRP2601P using the Keypad:</Sub>
        <Num
          items={[
            "Make sure the phone is idle.",
            "Press the MENU key to access the keypad MENU to configure the phone.",
            "Select MENU \u2192 Settings \u2192 Account settings to configure settings for SIP Proxy, Outbound Proxy, SIP User ID, SIP Auth ID and SIP Password.",
            "Follow MENU options to configure the basic features of the phone. For example: the IP address if using a static IP. For details, please check GRP260X series User Manual.",
            "Please contact your ITSP for additional settings that may be necessary to configure the phone.",
          ]}
        />
        <p className="mt-5 text-[12px] leading-5 text-neutral-600">
          The GRP2601/GRP2601P is not pre-configured to support or carry emergency calls to any hospital, law enforcement
          agency or medical care unit. Refer to online documents and FAQ for more detailed information:{" "}
          <a href="http://www.grandstream.com/our-products" target="_blank" rel="noreferrer" className="text-blue-700 underline">
            grandstream.com/our-products
          </a>
        </p>
      </Page>
    </div>
  );
}

// ---- Troubleshooting ---------------------------------------------------------

const problems: { q: string; a: ReactNode }[] = [
  {
    q: "The screen is blank or stuck on the logo",
    a: (
      <>
        Check the power adapter is plugged in at both ends and use only the adapter that came with the phone. Wait for
        the date and time to appear before touching anything. <strong>Never unplug the phone while it is starting up or
        updating</strong>; that can corrupt its software.
      </>
    ),
  },
  {
    q: "The phone does not show an IP address",
    a: "The phone is not online. Check the Ethernet cable is in the LAN socket (not PC), the other end is in your router or switch, and the router is working. Try another cable or another router port.",
  },
  {
    q: "The phone is on but will not register",
    a: (
      <ul className="list-disc space-y-1 pl-5">
        <li>Re-check the SIP details against this page, character by character. The password is case-sensitive.</li>
        <li>SIP User ID and Authenticate ID must both be your extension.</li>
        <li>Make sure the account is switched on (Account Active) and you saved and applied the change.</li>
        <li>Your internet must be working. Try opening any website on a computer on the same network.</li>
        <li>Restart the phone once after saving.</li>
      </ul>
    ),
  },
  {
    q: "I can call out but people cannot call me (or the reverse)",
    a: "Check My Numbers: the line should read Connected. If it shows offline, the phone is not registered, so follow the registration steps above. If it is registered and a call still fails, tell us the number and the time you tried.",
  },
  {
    q: "Calls ring but there is no sound, or sound only one way",
    a: "This is usually a router setting. Turn off “SIP ALG” (sometimes called SIP helper or SIP passthrough) in your router, restart the router and the phone, then try again. Also check the handset cord is firmly in the Handset socket.",
  },
  {
    q: "Calls cut out, or dialling gives “no response”",
    a: "Set the SIP transport to TCP and keep only the PCMU and PCMA codecs enabled (see the web page steps above). Some routers drop the larger packets the default UDP setting sends.",
  },
  {
    q: "I hear “balance too low” or “your plan has expired”",
    a: "Your line has run out of calling credit. Fund your wallet, or renew the plan, from Wallet and My Numbers. Calls work again straight away.",
  },
  {
    q: "I hear “only Nigerian numbers can be called”",
    a: "Deskphone lines can currently call Nigerian numbers only. Dial the full Nigerian number, for example 08012345678.",
  },
  {
    q: "I hear “unable to place your call”",
    a: "Our call checking service could not be reached. Wait a minute and try again. If it keeps happening, contact support.",
  },
  {
    q: "I cannot sign in to the phone's web page",
    a: "The user name is admin. The password is the random one printed on the sticker on the back of the phone, not your GramVoice password. If it still fails, you can reset the phone from its menu and use the sticker password again.",
  },
];

function Problem({ q, a }: { q: string; a: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl bg-[#242427]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[14px] font-semibold text-white"
      >
        {q}
        <ChevronDown className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-4 pb-4 text-[13px] leading-6 text-neutral-300" style={arial}>
          {a}
        </div>
      )}
    </div>
  );
}

// ---- SIP details for the signed-in customer ----------------------------------

function SipDetails() {
  const lines = useQuery({ queryKey: ["numbers"], queryFn: () => api.get<OwnedNumber[]>("/api/numbers") });
  const [pick, setPick] = useState(0);

  if (lines.isLoading) return <p className="text-[14px] text-neutral-400">Loading your line details…</p>;
  const list = lines.data ?? [];
  if (list.length === 0) {
    return (
      <p className="text-[14px] text-neutral-400" style={arial}>
        Once you have a number, your own SIP details appear here with copy buttons.{" "}
        <Link href="/devices" className="text-[#FF9C4B] hover:underline">Browse deskphones</Link>
      </p>
    );
  }
  const line = list[Math.min(pick, list.length - 1)];
  const p = line.phone;
  const port = String(p.sip_port ?? 5060);

  return (
    <div className="flex flex-col gap-4">
      {list.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {list.map((l, i) => (
            <button
              key={l.phone.id}
              type="button"
              onClick={() => setPick(i)}
              className={`rounded-lg px-3 py-1.5 text-[12px] transition-colors ${
                i === pick ? "bg-white font-semibold text-black" : "bg-[#242427] text-neutral-400 hover:text-white"
              }`}
            >
              {l.did_number}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <CopyField variant="panel" label="SIP Server" value={p.sip_server ?? ""} />
        <CopyField variant="panel" label="Port" value={port} />
        <CopyField variant="panel" label="SIP User ID" value={p.sip_extension} />
        <CopyField variant="panel" label="Authenticate ID" value={p.sip_extension} />
        <CopyField variant="panel" label="Authenticate Password" value={p.sip_password} secret />
        <CopyField variant="panel" label="Name (shown on screen)" value={p.caller_id ?? line.did_number} />
      </div>
    </div>
  );
}

// ---- Page ----------------------------------------------------------------------

const toc = [
  ["box", "Guide"],
  ["sip", "Your SIP details"],
  ["check", "Check it works"],
  ["help", "Troubleshooting"],
];

export default function SetupManualPage() {
  return (
    <div className="animate-fade-in-up">
      <PageHeader title="Setup Manual" subtitle="Grandstream GRP2601 quick installation guide, plus your own GramVoice setup details" />

      <nav className="mb-6 flex flex-wrap gap-2" aria-label="Manual sections">
        {toc.map(([id, label], i) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex items-center gap-2 rounded-lg bg-[#16171B] px-3 py-1.5 text-[12px] text-neutral-300 transition-colors hover:text-white"
          >
            <span className="text-[#FF9C4B]">{i + 1}</span>
            {label}
          </a>
        ))}
      </nav>

      <div className="flex w-full flex-col gap-6">
        <Guide />

        <Section
          id="sip"
          title="Enter your GramVoice SIP details"
          intro="The guide above says where to type your SIP details. These are yours, with copy buttons."
        >
          <SipDetails />

          <h3 className="mb-3 mt-8 text-[16px] font-bold text-white" style={arial}>On your computer (easiest)</h3>
          <Steps
            items={[
              <>Press <strong>UP</strong> on the phone to see its IP address, then open it in a browser on the same network.</>,
              <>Sign in: user name <strong>admin</strong>, password from the <strong>sticker on the back</strong> of the phone.</>,
              <>Open <strong>Accounts</strong>, then <strong>Account 1</strong>, then <strong>General Settings</strong>, fill in the table below, then press <strong>Save and Apply</strong>.</>,
              <>In the same account, open <strong>Network Settings</strong> and set <strong>SIP Transport</strong> to <strong>TCP</strong>. Under <strong>Codec Settings</strong>, keep only <strong>PCMU</strong> and <strong>PCMA</strong>. Save and apply again.</>,
            ]}
          />

          <div className="mt-5 overflow-x-auto rounded-xl bg-[#242427]">
            <table className="w-full text-left text-[13px]" style={arial}>
              <thead>
                <tr className="text-[11px] uppercase tracking-wide text-neutral-500">
                  <th className="px-4 py-3 font-medium">On the phone</th>
                  <th className="px-4 py-3 font-medium">Type this</th>
                </tr>
              </thead>
              <tbody className="text-neutral-300">
                {[
                  ["Account Active", "Yes"],
                  ["SIP Server (keypad: SIP Proxy)", "The SIP Server above"],
                  ["SIP User ID", "Your extension"],
                  ["Authenticate ID (keypad: SIP Auth ID)", "Your extension (same as User ID)"],
                  ["Authenticate Password (keypad: SIP Password)", "Your password"],
                  ["Name", "Your caller ID, so it shows on screen"],
                  ["Outbound Proxy", "Leave empty"],
                ].map(([a, b]) => (
                  <tr key={a} className="border-t border-white/5">
                    <td className="px-4 py-2.5 font-semibold text-white">{a}</td>
                    <td className="px-4 py-2.5">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <Warning>
              The Accounts menu names come from Grandstream&apos;s full user manual and can differ a little between software
              versions. If you cannot find a field, look for the same wording elsewhere in the Accounts section.
            </Warning>
          </div>
        </Section>

        <Section id="check" title="Check it works">
          <Steps
            items={[
              "Look at the phone's screen. It should show your number or extension, with no “Unregistered” message.",
              <>Open <Link href="/numbers" className="text-[#FF9C4B] hover:underline">My Numbers</Link>. The line should read <strong>Connected</strong>.</>,
              "Lift the handset. You should hear a dial tone.",
              "Call a Nigerian mobile number to test. Then call your GramVoice number from another phone to check incoming calls ring.",
            ]}
          />
          <div className="mt-4">
            <Warning>
              Your deskphone is not set up to call emergency services. Keep a mobile phone to hand for emergencies.
            </Warning>
          </div>
        </Section>

        <Section id="help" title="Troubleshooting" intro="Tap a problem to see what to try.">
          <div className="flex flex-col gap-2">
            {problems.map((p) => (
              <Problem key={p.q} q={p.q} a={p.a} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#242427] p-4">
            <div style={arial}>
              <p className="text-[14px] font-bold text-white">Still stuck?</p>
              <p className="text-[13px] text-neutral-400">Tell us your number and what you see on the phone&apos;s screen.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center rounded-lg bg-[#FF9C4B] px-5 text-[13px] font-semibold text-white hover:opacity-90"
            >
              Contact support
            </Link>
          </div>
        </Section>
      </div>
    </div>
  );
}
