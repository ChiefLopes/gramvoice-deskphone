import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import type { LegalDoc } from "@/lib/legal";

const arial = { fontFamily: "Arial, Helvetica, sans-serif" } as const;
const body = "text-[14px] leading-[22px] text-white/70";

/** Shared layout for the Privacy Policy and Terms of Service pages. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main
      // Not yet converted to the theme tokens. Pinned dark so a light device
      // theme cannot give it a white ground while its text is still hard-coded
      // white. Remove this attribute as part of converting the page.
      data-surface="dark"
      className="min-h-screen overflow-x-clip bg-black font-sans">
      <SiteHeader />

      <section className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:pt-[190px]" style={arial}>
        <div className="mx-auto flex w-full max-w-[920px] flex-col items-center gap-4 text-center">
          <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF9C4B]" />
            {doc.badge}
          </span>
          <h1
            className="font-bold text-white"
            style={{ fontSize: "clamp(34px, 5vw, 52px)", lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            {doc.title}
          </h1>
          <p className="text-[12px] text-white/60">Last Updated: {doc.updated}</p>
        </div>

        <div className="mx-auto mt-14 flex w-full max-w-[920px] flex-col gap-10">
          {doc.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-4">
              <h2 className="text-[20px] font-bold leading-7 text-white">{section.title}</h2>
              {section.blocks.map((block, i) => {
                if (block.type === "sub") {
                  return (
                    <h3 key={i} className="-mb-2 text-[14px] font-semibold text-white">
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={i} className={`${body} list-disc space-y-1.5 pl-6`}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} className={body}>
                    {block.text}
                  </p>
                );
              })}
            </section>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
