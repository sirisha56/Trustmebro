// Replace the placeholder values in this file before launch.

export const siteConfig = {
  siteName: "Meridian Quill",
  domain: "https://yourdomain.com",
  ownerName: "Your Name",
  email: "hello@yourdomain.com",
  location: "Bengaluru, India",
  tagline: "Essays, books, and premium digital real estate.",
};

export const domainListing = {
  enabled: true,
  price: "USD 18,000 or best offer",
  blurb:
    "If a buyer wants the name itself, this site can double as a clean public listing that points them to your inbox or marketplace listing.",
  inquiryEmail: "hello@yourdomain.com",
  marketplaceUrl: "",
};

export const books = [
  {
    slug: "the-small-catalog",
    title: "The Small Catalog Handbook",
    format: "Ebook",
    status: "Available now",
    price: "$19",
    shortTag: "Build a focused catalog that still sells.",
    description:
      "A concise guide to packaging ideas into digital products, pricing them clearly, and creating an offer page that does not feel crowded.",
    buyLink: "",
    sampleLink: "",
    featured: true,
    palette: ["#173f47", "#2f7f8c"],
  },
  {
    slug: "write-then-sell",
    title: "Write Then Sell",
    format: "PDF + EPUB",
    status: "Pre-order",
    price: "$24",
    shortTag: "Turn audience trust into clean product offers.",
    description:
      "A practical playbook for pairing essays, educational content, and digital products without turning your website into a noisy storefront.",
    buyLink: "",
    sampleLink: "",
    featured: true,
    palette: ["#553227", "#c86642"],
  },
  {
    slug: "one-domain-many-uses",
    title: "One Domain, Many Uses",
    format: "Ebook",
    status: "Available now",
    price: "$12",
    shortTag: "Use one strong web address as brand, storefront, and asset.",
    description:
      "A short guide to treating your domain as a business asset, not just a technical setting in a dashboard.",
    buyLink: "",
    sampleLink: "",
    featured: false,
    palette: ["#3d365c", "#7866d1"],
  },
];

export const posts = [
  {
    slug: "welcome-to-your-new-site",
    title: "Welcome to Your New Site",
    category: "Launch",
    published: "2026-04-20",
    readingTime: "4 min read",
    excerpt:
      "Why a compact site with writing, products, and a clear offer beats a scattered online presence.",
    content: `
      <p>A good personal site does not need to do everything. It needs to do a few important things clearly: explain what you make, give people something useful to read, and show them the next step if they want to buy.</p>
      <p>That is the core idea behind this starter. It keeps the stack simple enough to host almost anywhere, while still giving you room to publish articles and sell digital products.</p>
      <h2>Start with clarity, not complexity</h2>
      <p>Many first websites become difficult because they try to solve every future problem on day one. Instead, begin with a clear homepage, a reliable blog, and a straightforward product shelf.</p>
      <blockquote>A simple site you update consistently will outperform a complicated one you avoid touching.</blockquote>
      <h2>What belongs on the first version</h2>
      <ul>
        <li>A clear value proposition on the homepage</li>
        <li>Articles that show your thinking</li>
        <li>Product pages or cards that point to checkout</li>
        <li>An obvious contact path for serious opportunities</li>
      </ul>
      <p>Once that foundation is live, your site becomes easier to improve because every new feature is attached to a real audience need.</p>
    `,
  },
  {
    slug: "how-to-sell-digital-books-without-a-backend",
    title: "How to Sell Digital Books Without a Backend",
    category: "Commerce",
    published: "2026-04-18",
    readingTime: "5 min read",
    excerpt:
      "The easiest way to start selling books online is to let a hosted checkout handle the hard parts.",
    content: `
      <p>You do not need a custom cart, inventory system, or payment server to sell a first digital book. In many cases, a hosted checkout link is the right first step.</p>
      <h2>Why hosted checkout works well</h2>
      <p>A static site is fast, affordable, and easier to secure. Hosted checkout tools reduce the amount of sensitive payment logic that lives on your own website.</p>
      <h2>A practical first workflow</h2>
      <ul>
        <li>Create a product in your payment platform</li>
        <li>Copy its hosted payment link</li>
        <li>Paste the link into your site content</li>
        <li>Publish an article that naturally points readers to the offer</li>
      </ul>
      <p>This approach is especially good when you are validating whether readers want the book before you invest in a larger storefront.</p>
      <p>Later, if sales volume grows, you can add automation for delivery, receipts, post-purchase email, and customer accounts.</p>
    `,
  },
  {
    slug: "treat-the-domain-like-a-product",
    title: "Treat the Domain Like a Product",
    category: "Domains",
    published: "2026-04-12",
    readingTime: "3 min read",
    excerpt:
      "If you own a strong name, your site can present it as a premium asset instead of hiding that fact.",
    content: `
      <p>A memorable domain is not only a technical setting. It can also be part of your positioning, your marketing, and sometimes a saleable asset in its own right.</p>
      <h2>Why make the offer visible</h2>
      <p>If someone is already visiting the site, they are already qualified enough to understand the value of the name. Making the opportunity visible saves back-and-forth and creates a cleaner path to inquiry.</p>
      <h2>Keep the process practical</h2>
      <p>Your website should not try to transfer the domain directly. Instead, use the site to communicate:</p>
      <ul>
        <li>that the domain is available</li>
        <li>what price or offer range you expect</li>
        <li>how serious buyers should contact you</li>
      </ul>
      <p>After that, complete the actual transfer through your registrar or an escrow or marketplace process.</p>
    `,
  },
];
