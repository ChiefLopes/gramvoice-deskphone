import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import { PageHero, Sticker } from "@/components/ui/toon";
import type { LegalDoc } from "@/lib/legal";

const body = "text-base font-normal leading-7 text-fg/80";

/** Shared layout for the Privacy Policy and Terms of Service pages. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main className="min-h-screen overflow-x-clip bg-surface font-sans">
      <SiteHeader />

      <PageHero
        art={null}
        sticker={<Sticker>{doc.badge}</Sticker>}
        title={doc.title}
        lede={`Last Updated: ${doc.updated}`}
      />

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="flex w-full max-w-[76ch] flex-col gap-12">
          {doc.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-4">
              <h2 className="toon-title text-2xl">{section.title}</h2>
              {section.blocks.map((block, i) => {
                if (block.type === "sub") {
                  return (
                    <h3 key={i} className="-mb-2 font-display text-base font-bold text-fg">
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
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
