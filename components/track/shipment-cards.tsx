import Image from "next/image";
import { Check, Download, Headphones, MapPin, Navigation, ShieldCheck, Truck } from "lucide-react";
import { milestonesReached, type Milestone, type Shipment } from "@/lib/shipment";

const card = "rounded-[20px] bg-[#16171B] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.35)]";
const arial = { fontFamily: "Arial, Helvetica, sans-serif" };

export function OrderCard({ s }: { s: Shipment }) {
  return (
    <section className={`${card} flex flex-col gap-6`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[20px] font-bold text-white" style={arial}>Order #{s.orderNumber}</h2>
            {s.badge && (
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${
                  s.badge.tone === "success" ? "bg-[#34d399]/15 text-[#34d399]" : "bg-white/10 text-neutral-300"
                }`}
              >
                {s.badge.label}
              </span>
            )}
          </div>
          <p className="mt-1 text-[13px] text-neutral-400" style={arial}>{s.placedOn}</p>
        </div>
        {s.carrier && (
          <span className="rounded-lg bg-[#242427] px-3 py-2 text-[13px] font-semibold text-white" style={arial}>
            {s.carrier}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-6 rounded-2xl bg-[#242427] p-4 md:flex-row md:items-center">
        <div className="relative mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-xl bg-black/30 md:mx-0">
          <Image src={s.product.image} alt={s.product.name} fill sizes="160px" className="object-contain p-2" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-bold text-white" style={arial}>{s.product.name}</h3>
          {s.product.description && (
            <p className="mt-1 text-[13px] leading-5 text-neutral-400" style={arial}>{s.product.description}</p>
          )}
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-4">
            {s.details.map((d) => (
              <div key={d.label} className="min-w-0">
                <dt className="text-[11px] uppercase tracking-wide text-neutral-500">{d.label}</dt>
                <dd
                  className={`break-words text-[13px] font-semibold ${
                    d.tone === "accent" ? "text-[#FF9C4B]" : d.tone === "success" ? "text-[#34d399]" : "text-white"
                  }`}
                >
                  {d.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Step({ m, last }: { m: Milestone; last: boolean }) {
  const done = m.state === "completed";
  const current = m.state === "current";
  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {!last && (
        <span
          aria-hidden
          className={`absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px ${done ? "bg-[#34d399]/60" : "bg-white/10"}`}
        />
      )}
      <span
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
          done
            ? "border-[#34d399] bg-[#34d399] text-black"
            : current
              ? "border-[#FF9C4B] bg-[#FF9C4B]/20 text-[#FF9C4B]"
              : "border-white/15 bg-transparent text-neutral-600"
        }`}
      >
        {done ? <Check className="h-4 w-4" strokeWidth={3} /> : current ? <Truck className="h-4 w-4" /> : null}
      </span>
      <div
        className={`min-w-0 flex-1 ${current ? "rounded-xl border border-[#FF9C4B] bg-[#FF9C4B]/5 p-4" : "pt-0.5"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className={`text-[14px] font-bold ${m.state === "pending" ? "text-neutral-400" : "text-white"}`} style={arial}>
            {m.title}
          </h4>
          <span className="flex items-center gap-2 text-[11px] text-neutral-500">
            {current && <span className="rounded bg-[#FF9C4B] px-2 py-0.5 font-bold text-black">CURRENT ACTIVE</span>}
            {done && <span className="font-semibold text-[#34d399]">Completed</span>}
            {m.state === "pending" && <span className="font-semibold">Pending</span>}
          </span>
        </div>
        {m.time && <p className="text-[12px] text-neutral-500">{m.time}</p>}
        <p className="mt-1 text-[13px] leading-5 text-neutral-400" style={arial}>{m.description}</p>
        {m.driver && (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-[#242427] p-3">
              <p className="text-[11px] uppercase text-neutral-500">Driver Contact</p>
              <p className="text-[13px] font-semibold text-white">{m.driver.phone}</p>
            </div>
            {m.driver.pin && (
              <div className="rounded-lg bg-[#242427] p-3">
                <p className="text-[11px] uppercase text-neutral-500">Security PIN</p>
                <p className="text-[13px] font-semibold tracking-[0.3em] text-[#FF9C4B]">{m.driver.pin}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export function JourneyCard({ s }: { s: Shipment }) {
  const reached = milestonesReached(s.milestones);
  return (
    <section className={card}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[18px] font-bold text-white" style={arial}>Shipment Journey</h2>
        <span className="text-[13px] text-neutral-400">
          <span className="font-bold text-[#34d399]">{reached} of {s.milestones.length}</span> Milestones Reached
        </span>
      </div>
      <ol>
        {s.milestones.map((m, i) => (
          <Step key={m.title} m={m} last={i === s.milestones.length - 1} />
        ))}
      </ol>
      {s.isSample && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[12px] text-neutral-500">
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#34d399]" /> End-to-End Cryptographic Chain-of-Custody
          </span>
          <span className="flex items-center gap-2 text-neutral-600">
            <Download className="h-4 w-4" /> Proof of dispatch (sample)
          </span>
        </div>
      )}
    </section>
  );
}

export function SideColumn({ s }: { s: Shipment }) {
  return (
    <aside className="flex w-full flex-col gap-6 xl:w-[304px] xl:shrink-0">
      {s.telemetry && (
        <section className={`${card} !p-4`}>
          <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl bg-[#242427]">
            <div
              aria-hidden
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <Navigation className="relative h-8 w-8 text-[#FF9C4B]" />
            <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 text-[10px] text-neutral-300">
              {s.telemetry.gps}
            </span>
          </div>
          <div className="mt-3 flex items-start justify-between gap-2">
            <div>
              <p className="text-[13px] font-bold text-white">Live Van Telemetry</p>
              <p className="text-[12px] text-neutral-400">{s.telemetry.vehicle}</p>
              <p className="text-[12px] text-neutral-400">{s.telemetry.distance}</p>
            </div>
            <span className="rounded-full bg-[#34d399]/15 px-2 py-1 text-[10px] font-bold text-[#34d399]">
              {s.telemetry.status}
            </span>
          </div>
        </section>
      )}

      {s.delivery && (
        <section className={`${card} flex flex-col gap-4`}>
          <h3 className="text-[16px] font-bold text-white" style={arial}>Delivery Details</h3>
          {s.delivery.latest && (
            <div>
              <p className="text-[11px] uppercase text-neutral-500">Latest reported location</p>
              <p className="text-[13px] font-semibold text-white">{s.delivery.latest.place}</p>
              <p className="text-[12px] text-neutral-400">{s.delivery.latest.note}</p>
            </div>
          )}
          {s.delivery.destination && (
            <div>
              <p className="text-[11px] uppercase text-neutral-500">Destination address</p>
              <p className="flex gap-2 whitespace-pre-line text-[13px] text-white">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9C4B]" />
                {s.delivery.destination.address}
              </p>
              {s.delivery.destination.verified && (
                <p className="mt-1 text-[11px] text-[#34d399]">Verified Office</p>
              )}
            </div>
          )}
          {s.delivery.partner && (
            <div>
              <p className="text-[11px] uppercase text-neutral-500">Delivery partner</p>
              <p className="text-[13px] font-semibold text-white">{s.delivery.partner.name}</p>
              <p className="text-[12px] text-neutral-400">{s.delivery.partner.service}</p>
              <p className="text-[12px] text-neutral-400">Waybill <span className="text-[#FF9C4B]">{s.delivery.partner.waybill}</span></p>
            </div>
          )}
        </section>
      )}

      <section className={`${card} flex items-start gap-3`}>
        <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9C4B]" />
        <div>
          <p className="text-[14px] font-bold text-white">Gramvoice Logistics Desk</p>
          <p className="mb-3 text-[12px] text-neutral-400">Need to change your delivery? Contact us.</p>
          <a
            href="/contact"
            className="inline-flex h-9 items-center rounded-lg bg-[#242427] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#2c2c2c]"
          >
            Contact support
          </a>
        </div>
      </section>
    </aside>
  );
}
