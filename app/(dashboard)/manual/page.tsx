import PageHeader from "@/components/dashboard/page-header";

// Copy as supplied in the design. Each entry is one paragraph; a "\n" inside
// an entry is a line break within that paragraph.
const sections: { heading?: string; paragraphs: string[] }[] = [
  {
    paragraphs: [
      "Running a small business means wearing many hats. You're managing customers, handling orders, solving problems, and trying to keep everything running smoothly. With so much going on, it's easy for communication to take a back seat.",
      "But here's the thing: the way you communicate with your customers can make all the difference.\nA missed call, a delayed response, or a frustrating conversation can leave a customer looking elsewhere. On the other hand, a quick response and a smooth calling experience can turn a first-time caller into a loyal customer.",
      "The good news? You don't need a big team or an expensive phone system to make your business communication better. You just need the right tools and a smarter approach.",
    ],
  },
  {
    heading: "Make It Easy for Customers to Reach You",
    paragraphs: [
      "Imagine a customer calling to ask about your products or services, only to find that your business line is unavailable. They might try again, but there's also a chance they'll move on to a competitor.",
      "That's why having a reliable business phone line matters.\nA dedicated business number gives customers a clear and professional way to contact you. It also helps separate your business conversations from your personal calls, making it easier to manage both.",
      "With GramVoice Deskphone, you can get a Nigerian business number and set up your calling solution without investing in traditional deskphone hardware.",
    ],
  },
  {
    heading: "Respond Faster and Make Every Call Count",
    paragraphs: [
      "Customers appreciate businesses that respect their time. Whether they're asking about a product, checking an order, or seeking support, getting a timely response makes the experience better.",
      "Start by making call handling a priority. Set aside time to return missed calls, respond to enquiries, and follow up with customers who need additional assistance.",
      "It's also important to keep conversations focused and helpful. Listen carefully, understand what the customer needs, and provide clear answers instead of making them repeat themselves.\nSometimes, it's the little things that make a customer feel valued.",
    ],
  },
  {
    heading: "Keep Track of Your Calls",
    paragraphs: [
      "Ever finished a busy day and struggled to remember who called, which enquiries you handled, or which customers you still need to contact?\nYou're not alone.",
    ],
  },
];

export default function SetupManualPage() {
  return (
    <div className="animate-fade-in-up">
      <PageHeader title="Setup Manual" subtitle="Setup your deskphone easily" />
      <article className="max-w-[1100px]" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        {sections.map((section, i) => (
          <section key={i} className={i > 0 ? "mt-10" : undefined}>
            {section.heading && (
              <h2 className="mb-4 text-[22px] font-bold leading-8 text-white">{section.heading}</h2>
            )}
            <div className="flex flex-col gap-6">
              {section.paragraphs.map((p, j) => (
                <p key={j} className="whitespace-pre-line text-[14px] leading-[28px] text-[#a3a3a3]">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
