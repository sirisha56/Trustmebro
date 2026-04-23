import { books, domainListing, posts, siteConfig } from "./data.js";

const page = document.body.dataset.page;
const sortedPosts = [...posts].sort(
  (left, right) => new Date(right.published) - new Date(left.published)
);

function formatDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value));
}

function domainHost() {
  return siteConfig.domain.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function bindText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function bindContactLinks() {
  const defaultSubject = encodeURIComponent(`Website inquiry for ${domainHost()}`);

  document.querySelectorAll("[data-contact-link]").forEach((node) => {
    node.href = `mailto:${siteConfig.email}?subject=${defaultSubject}`;

    if (node.hasAttribute("data-contact-email")) {
      node.textContent = siteConfig.email;
    }
  });
}

function bindDomainLinks() {
  const inquiryTarget = document.querySelector("[data-domain-inquiry-link]");
  const marketplaceTarget = document.querySelector("[data-domain-marketplace-link]");
  const domainSection = document.getElementById("domain-sale");

  if (!domainSection) {
    return;
  }

  if (!domainListing.enabled) {
    domainSection.hidden = true;
    return;
  }

  if (inquiryTarget) {
    const subject = encodeURIComponent(`Inquiry about ${domainHost()}`);
    inquiryTarget.href = `mailto:${domainListing.inquiryEmail}?subject=${subject}`;
  }

  if (marketplaceTarget) {
    if (domainListing.marketplaceUrl) {
      marketplaceTarget.href = domainListing.marketplaceUrl;
    } else {
      marketplaceTarget.hidden = true;
    }
  }
}

function setupNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function createBookCard(book) {
  const coverStyle = `--cover-a:${book.palette[0]}; --cover-b:${book.palette[1]};`;
  const orderSubject = encodeURIComponent(`Book order: ${book.title}`);
  const orderHref = book.buyLink || `mailto:${siteConfig.email}?subject=${orderSubject}`;
  const orderAttributes = book.buyLink
    ? 'target="_blank" rel="noreferrer"'
    : "";

  return `
    <article class="card book-card reveal">
      <div class="cover-tile" style="${coverStyle}">
        <p class="cover-tile__eyebrow">${book.format}</p>
        <h3>${book.title}</h3>
        <p>${book.shortTag}</p>
      </div>
      <div class="card__body">
        <div class="meta-row">
          <span class="pill">${book.status}</span>
          <span class="price">${book.price}</span>
        </div>
        <h3>${book.title}</h3>
        <p>${book.description}</p>
        <div class="button-row">
          <a class="button button--primary" href="${orderHref}" ${orderAttributes}>
            ${book.buyLink ? "Buy now" : "Order by email"}
          </a>
          ${
            book.sampleLink
              ? `<a class="button button--ghost" href="${book.sampleLink}" target="_blank" rel="noreferrer">Read sample</a>`
              : ""
          }
        </div>
      </div>
    </article>
  `;
}

function createPostCard(post) {
  const url = `post.html?slug=${encodeURIComponent(post.slug)}`;

  return `
    <article class="card post-card reveal">
      <div class="post-card__meta">
        <span class="pill">${post.category}</span>
        <span>${formatDate(post.published)} · ${post.readingTime}</span>
      </div>
      <h3><a href="${url}">${post.title}</a></h3>
      <p>${post.excerpt}</p>
      <a class="text-link" href="${url}">Read article</a>
    </article>
  `;
}

function renderBooks(selector, items) {
  const container = document.querySelector(selector);

  if (!container) {
    return;
  }

  container.innerHTML = items.map(createBookCard).join("");
}

function renderPosts(selector, items) {
  const container = document.querySelector(selector);

  if (!container) {
    return;
  }

  if (!items.length) {
    container.innerHTML = `
      <article class="empty-state">
        <h3>No posts match that search.</h3>
        <p>Try a different keyword or add more posts to the data file.</p>
      </article>
    `;
    return;
  }

  container.innerHTML = items.map(createPostCard).join("");
}

function renderHomePage() {
  const featuredBooks = books.filter((book) => book.featured).slice(0, 2);
  renderBooks("#featured-books", featuredBooks.length ? featuredBooks : books.slice(0, 2));
  renderPosts("#recent-posts", sortedPosts.slice(0, 3));
}

function renderBlogPage() {
  renderPosts("#all-posts", sortedPosts);

  const input = document.querySelector("[data-post-search]");
  if (!input) {
    return;
  }

  input.addEventListener("input", (event) => {
    const term = event.target.value.trim().toLowerCase();

    const filtered = sortedPosts.filter((post) => {
      const haystack = `${post.title} ${post.category} ${post.excerpt}`.toLowerCase();
      return haystack.includes(term);
    });

    renderPosts("#all-posts", filtered);
    observeReveals();
  });
}

function renderBooksPage() {
  renderBooks("#all-books", books);
}

function renderPostPage() {
  const container = document.querySelector("[data-post-container]");
  if (!container) {
    return;
  }

  const slug = new URLSearchParams(window.location.search).get("slug");
  const post = sortedPosts.find((entry) => entry.slug === slug);

  if (!post) {
    container.innerHTML = `
      <p class="eyebrow">Post not found</p>
      <h1>This article could not be found.</h1>
      <p>Check the URL or go back to the blog listing.</p>
      <a class="button button--primary" href="blog.html">Back to blog</a>
    `;
    return;
  }

  document.title = `${post.title} | ${siteConfig.siteName}`;

  container.innerHTML = `
    <a class="text-link article__back" href="blog.html">Back to all posts</a>
    <header class="article__header">
      <p class="eyebrow">${post.category}</p>
      <h1>${post.title}</h1>
      <p class="article__meta">${formatDate(post.published)} · ${post.readingTime}</p>
      <p class="article__excerpt">${post.excerpt}</p>
    </header>
    <div class="article__body">
      ${post.content}
    </div>
  `;
}

let revealObserver;

function observeReveals() {
  const targets = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );
  }

  targets.forEach((target) => {
    if (!target.classList.contains("is-visible")) {
      revealObserver.observe(target);
    }
  });
}

function bootstrap() {
  bindText("[data-site-name]", siteConfig.siteName);
  bindText("[data-site-domain]", domainHost());
  bindText("[data-current-year]", String(new Date().getFullYear()));
  bindText("[data-domain-price]", domainListing.price);
  bindText("[data-domain-blurb]", domainListing.blurb);
  bindContactLinks();
  bindDomainLinks();
  setupNav();

  if (page === "home") {
    renderHomePage();
  }

  if (page === "blog") {
    renderBlogPage();
  }

  if (page === "books") {
    renderBooksPage();
  }

  if (page === "post") {
    renderPostPage();
  }

  observeReveals();
}

bootstrap();
