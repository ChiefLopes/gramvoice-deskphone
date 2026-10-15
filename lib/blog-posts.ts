// Placeholder blog content for the marketing site. There is no CMS or blog
// API behind this yet — the listing and article pages render from this array.

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Card image used on the listing and the landing page. */
  image: string;
  /** Wide banner on the article page; falls back to `image`. */
  heroImage?: string;
  date: string;
  readTime: string;
  content: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "smarter-way-to-handle-calls",
    title: "Why Your Business Needs a Smarter and More Efficient Way to Handle Calls.",
    image: "/blog-1.png",
    heroImage: "/blog-hero-1.png",
    date: "Oct 10, 2026",
    readTime: "4 min read",
    content: [
      {
        paragraphs: [
          "Every call your business receives is someone choosing to reach out. How that call is handled often decides whether they stay a customer or go looking elsewhere.",
          "Traditional phone setups make that harder than it needs to be: hardware to buy, lines to install, and no clear record of what happened after the call ended.",
        ],
      },
      {
        heading: "Calls Are Still Where Decisions Happen",
        paragraphs: [
          "Messaging and email are useful, but when a customer has a question that matters to them, they call. A line that rings out sends a message of its own.",
          "A dedicated business number gives people a dependable way to reach you, and keeps business conversations separate from your personal phone.",
        ],
      },
      {
        heading: "A Simpler Setup Changes the Equation",
        paragraphs: [
          "With a Nigerian business number and SIP credentials, you can be taking calls the same day, using a deskphone or a softphone app you already have.",
          "No installation visit, no contracts for hardware you may outgrow — just a line that works and a dashboard that shows you what happened on it.",
        ],
      },
    ],
  },
  {
    slug: "deskphone-built-for-modern-businesses",
    title: "Work Smarter and Stay Connected with a Deskphone Built for Modern Businesses.",
    image: "/blog-2.png",
    date: "Oct 10, 2026",
    readTime: "4 min read",
    content: [
      {
        paragraphs: [
          "The deskphone never really went away. What changed is what sits behind it — the line, the routing, and the record of every conversation.",
          "A modern business phone should fit the way your team already works, whether that means a handset on a desk or an app on a laptop.",
        ],
      },
      {
        heading: "One Number, Whatever Device You Prefer",
        paragraphs: [
          "Your SIP credentials work with compatible deskphones and softphone apps alike, so the same business number can follow a person between their desk and the road.",
          "That flexibility matters for small teams, where the person answering the phone is rarely sitting in the same place all day.",
        ],
      },
      {
        heading: "Built to Grow With the Team",
        paragraphs: [
          "Start with a single line and add devices as you hire. Each one is provisioned the same way, so growing the setup does not mean rebuilding it.",
          "Billing stays predictable too: a one-time cost for the hardware you choose, and a monthly service charge per device.",
        ],
      },
    ],
  },
  {
    slug: "better-customer-experiences",
    title: "How Small Businesses Can Deliver Better Customer Experiences Through Smarter Communication.",
    image: "/blog-3.png",
    heroImage: "/blog-hero-1.png",
    date: "Oct 10, 2026",
    readTime: "5 min read",
    content: [
      {
        paragraphs: [
          "Running a small business means wearing many hats. You're managing customers, handling orders, solving problems, and trying to keep everything running smoothly. With so much going on, it's easy for communication to take a back seat.",
          "But here's the thing: the way you communicate with your customers can make all the difference.",
          "A missed call, a delayed response, or a frustrating conversation can leave a customer looking elsewhere. On the other hand, a quick response and a smooth calling experience can turn a first-time caller into a loyal customer.",
          "The good news? You don't need a big team or an expensive phone system to make your business communication better. You just need the right tools and a smarter approach.",
        ],
      },
      {
        heading: "Make It Easy for Customers to Reach You",
        paragraphs: [
          "Imagine a customer calling to ask about your products or services, only to find that your business line is unavailable. They might try again, but there's also a chance they'll move on to a competitor.",
          "That's why having a reliable business phone line matters.",
          "A dedicated business number gives customers a clear and professional way to contact you. It also helps separate your business conversations from your personal calls, making it easier to manage both.",
          "With GramVoice Deskphone, you can get a Nigerian business number and set up your calling solution without investing in traditional deskphone hardware.",
        ],
      },
      {
        heading: "Respond Faster and Make Every Call Count",
        paragraphs: [
          "Customers appreciate businesses that respect their time. Whether they're asking about a product, checking an order, or seeking support, getting a timely response makes the experience better.",
          "Start by making call handling a priority. Set aside time to return missed calls, respond to enquiries, and follow up with customers who need additional assistance.",
          "It's also important to keep conversations focused and helpful. Listen carefully, understand what the customer needs, and provide clear answers instead of making them repeat themselves.",
          "Sometimes, it's the little things that make a customer feel valued.",
        ],
      },
      {
        heading: "Keep Track of Your Calls",
        paragraphs: [
          "Ever finished a busy day and struggled to remember who called, which enquiries you handled, or which customers you still need to contact? You're not alone.",
          "Keeping track of your calls helps you stay organised and reduces the chances of important conversations slipping through the cracks.",
          "Call logs make it easier to review incoming, outgoing, and missed calls. They can help you identify calls that need follow-up and give you a clearer picture of your business communication.",
          "With GramVoice Deskphone's call history features, you can review relevant call details and stay on top of your daily conversations.",
        ],
      },
    ],
  },
  {
    slug: "choosing-a-nigerian-business-number",
    title: "Choosing a Nigerian Business Number That Customers Actually Recognise and Trust.",
    image: "/blog-4.png",
    date: "Oct 08, 2026",
    readTime: "3 min read",
    content: [
      {
        paragraphs: [
          "A business number is often the first thing a customer sees about you — on an invoice, a shopfront, or a search result. It is worth choosing deliberately.",
        ],
      },
      {
        heading: "Local Numbers Build Local Trust",
        paragraphs: [
          "Customers are more likely to answer, and more likely to call back, when the number looks like it belongs to a business near them.",
          "A Nigerian DID gives you that familiarity without tying you to a particular office or landline.",
        ],
      },
      {
        heading: "Keep It Consistent Everywhere",
        paragraphs: [
          "Once you have the number, use it everywhere: receipts, social profiles, your website, and your email signature. Consistency is what makes a number recognisable.",
        ],
      },
    ],
  },
  {
    slug: "sip-credentials-explained",
    title: "SIP Credentials Explained: What They Are and How to Connect Your First Device.",
    image: "/blog-5.png",
    date: "Oct 03, 2026",
    readTime: "4 min read",
    content: [
      {
        paragraphs: [
          "If you have just bought a business line, you will have been handed a set of SIP credentials. Here is what they are and what to do with them.",
        ],
      },
      {
        heading: "What the Credentials Actually Are",
        paragraphs: [
          "A SIP account is a username, a password, and a server address. Together they tell a phone how to register with the network that carries your calls.",
          "Any SIP-compatible device can use them — a physical deskphone, a desktop softphone, or a mobile app.",
        ],
      },
      {
        heading: "Connecting Your First Device",
        paragraphs: [
          "Enter the server address and credentials in your device's account settings, save, and wait for it to show as registered. At that point the line is live and ready to take calls.",
          "If registration fails, it is almost always a typo in the server address or a network blocking SIP traffic.",
        ],
      },
    ],
  },
  {
    slug: "call-logs-that-tell-you-something",
    title: "Turning Call Logs Into Insight: What Your Business Conversations Reveal.",
    image: "/blog-6.png",
    date: "Sep 29, 2026",
    readTime: "3 min read",
    content: [
      {
        paragraphs: [
          "Call logs are easy to ignore until you need them. Read properly, they tell you a lot about how your business is actually running.",
        ],
      },
      {
        heading: "Look for the Calls You Missed",
        paragraphs: [
          "Missed calls clustered at a particular time of day usually mean nobody was available to answer, not that customers stopped calling.",
          "That is a staffing question disguised as a phone question.",
        ],
      },
      {
        heading: "Follow Up While It Still Matters",
        paragraphs: [
          "A missed call returned the same day often still converts. A week later, it rarely does. Reviewing your log daily is a small habit with an outsized effect.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
