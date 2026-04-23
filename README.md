# Author Site Starter For Cloudflare Pages

This starter gives you a fast static website that can do three jobs at once:

- publish blog posts
- sell books with external checkout links
- advertise the domain itself for sale

Everything that visitors see lives in `public/`.

## Files

- `public/index.html`: homepage
- `public/blog.html`: blog listing page
- `public/post.html`: single blog post page
- `public/books.html`: books page
- `public/assets/data.js`: edit your brand, books, posts, and domain-sale details here first
- `public/assets/app.js`: rendering and interaction logic
- `public/assets/styles.css`: visual design

## 1. Customize your site

Open `public/assets/data.js` and replace the sample values:

1. Update `siteConfig` with your site name, real domain, email address, and owner name.
2. Update `domainListing` if you want to advertise the domain for sale.
3. Replace the sample `books` array with your real books.
4. Replace the sample `posts` array with your real blog posts.

## 2. Add your books

For each book in `public/assets/data.js`, update:

- `title`
- `price`
- `format`
- `status`
- `description`
- `buyLink`
- `sampleLink`

If `buyLink` is blank, the site will fall back to an email order button.

## 3. Add your blog posts

Each blog post is stored as an object in `public/assets/data.js`.

For every new post:

1. Copy one existing object in the `posts` array.
2. Give it a new `slug`.
3. Update the title, excerpt, published date, and reading time.
4. Write the article body inside `content` using simple HTML like `<p>`, `<h2>`, `<ul>`, and `<blockquote>`.

Example:

```js
{
  slug: "my-first-post",
  title: "My First Post",
  category: "Writing",
  published: "2026-04-23",
  readingTime: "4 min read",
  excerpt: "A short summary for the blog page.",
  content: `
    <p>Opening paragraph.</p>
    <h2>A section heading</h2>
    <p>More content here.</p>
  `,
}
```

## 4. Preview locally

Because the site uses JavaScript modules, preview it with a local server instead of double-clicking the HTML files.

If you have Python installed:

```powershell
cd C:\Users\siris\Documents\Codex\2026-04-23-i-bought-a-domain-set-its
python -m http.server 8080 --directory public
```

Then open `http://localhost:8080`.

## 5. Put the code on GitHub

Cloudflare Pages is easiest to manage long-term through Git because you will keep publishing new blog posts.

```powershell
cd C:\Users\siris\Documents\Codex\2026-04-23-i-bought-a-domain-set-its
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

## 6. Deploy on Cloudflare Pages

I recommend Git integration instead of Direct Upload because Cloudflare says Direct Upload projects cannot later be switched to Git integration.

In Cloudflare Pages:

1. Go to `Workers & Pages`.
2. Select `Create application`.
3. Select `Pages`.
4. Select `Import an existing Git repository`.
5. Connect GitHub or GitLab and choose your repository.
6. In build settings, use:
   - Production branch: `main`
   - Build command: `exit 0`
   - Build output directory: `public`
7. Select `Save and Deploy`.

After deployment, Cloudflare will give you a `*.pages.dev` URL.

## 7. Attach your real domain

Because your nameservers are already on Cloudflare, custom domain setup is simple:

1. Open your Pages project.
2. Go to `Custom domains`.
3. Select `Set up a domain`.
4. Enter your apex domain, like `yourdomain.com`, or a subdomain like `www.yourdomain.com`.
5. Confirm the setup.

Cloudflare can create the needed DNS record for a zone already managed in the same account.

## 8. Sell books with Stripe Payment Links

The simplest safe way to sell books on a static site is to use hosted checkout links.

With Stripe Payment Links:

1. In Stripe Dashboard, open `Payment Links`.
2. Select `New`.
3. Create a product for each book.
4. Copy the payment link for that book.
5. Paste that URL into the book's `buyLink` in `public/assets/data.js`.
6. Redeploy by pushing the change to GitHub.

You can also use another hosted checkout provider if you prefer. This starter only needs a URL for each product.

## 9. Sell the domain

Domains are usually transferred through your registrar account or an escrow/marketplace flow, not directly through custom website code.

For that reason, this starter does two practical things:

- shows a domain sale price or “make an offer” message
- sends buyers to your email or a marketplace listing

To enable that, edit `domainListing` in `public/assets/data.js`.

If you do not want to advertise the domain publicly, set `enabled: false`.

## 10. Before going live

1. Replace `https://yourdomain.com` in `public/assets/data.js`.
2. Replace the placeholder email address.
3. Replace the sample books and sample blog posts.
4. Update `public/robots.txt` and `public/sitemap.xml` with your real domain.
5. Test all buy links and inquiry links.
6. Push the final changes to GitHub so Cloudflare redeploys.

## Recommended next upgrade

This starter is intentionally simple and deploys without a backend.

If you later want any of these, that would be the next phase:

- a real CMS for writing posts without editing code
- on-site checkout instead of hosted payment links
- automatic contact forms with spam protection
- inventory, order emails, and downloadable book delivery

## References

- Cloudflare Pages Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/
- Cloudflare Pages static HTML guide: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- Cloudflare Pages custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Cloudflare Pages direct upload: https://developers.cloudflare.com/pages/get-started/direct-upload/
- Stripe Payment Links: https://docs.stripe.com/payment-links
