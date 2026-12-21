# EdgeFolio - Next.js Theme

[EdgeFolio](https://elegantstack.netlify.app/edgefolio-demo) - the fully-functional React Next.js Portfolio and Blog Theme for creative professionals. With its sleek design, powerful features, and lightning-fast performance, EdgeFolio will help you take your online presence to the next level. Whether you're a freelancer, a content creator, or a creative professional, this theme has you covered.

- [Live Demo](https://elegantstack.netlify.app/edgefolio-demo)
- [Documentation](https://elegantstack.netlify.app/edgefolio)

## Content from Payload CMS

The pages, menu, blog posts and projects can be edited in Payload CMS instead of the Markdown files in `content/` and
`theme.config.js`, which stay in use for everything not in the CMS. The photo portfolio at `/photos` (albums, photos
with AI-written descriptions and tags) comes only from the CMS. Setup and usage: [docs/payload-cms.md](docs/payload-cms.md).

## Google Analytics

1. In [Google Analytics](https://analytics.google.com), create a GA4 property with a **Web** data stream for your domain
   (Admin → Data streams). Copy the stream's **Measurement ID**, which starts with `G-`.
2. In the same stream, open **Enhanced measurement → Page views → Show advanced settings** and turn off **Page changes
   based on browser history events**. The site reports every page itself; with this on, each page would count twice.
3. Set `NEXT_PUBLIC_GA_ID=G-…` and build the site again: the ID is added to the pages when they are built.
   - **Docker**: in `.env`, then rebuild the image (`docker build`) and restart the container.
   - **Vercel**: Project → Settings → Environment Variables, then redeploy.

Visitors see a banner asking whether the site may use Google Analytics cookies. Google's script only loads, and its
cookies are only set, after they accept. The choice is remembered, and the cookie button in the menu lets visitors
change it; declining afterwards deletes the cookies. Advertising features stay off (Google's consent mode).

Without `NEXT_PUBLIC_GA_ID` there is no banner and nothing is sent. `npm run dev` never sends anything.

## Contact form

The form on `/contact` (its questions are in `content/contact-form.json`) emails each message to you, with the
visitor's address as Reply-To, so replying answers them. It sends over SMTP with the same settings as the CMS and
awoz-api, e.g. through Amazon SES (`pages/api/contact-form.js`, `lib/contact-form.js`, `lib/smtp.js`):

1. **Verify the sender's domain** in SES: _Configuration → Identities → Create identity → Domain_, with Easy DKIM, and
   add the DNS records it shows. If the CMS already sends from that domain, it's done.
2. **Create SMTP credentials** in SES: _SMTP settings → Create SMTP credentials_ (or reuse the CMS's). They aren't AWS
   access keys, and only work in that SES region.
3. **Set them for the website**, in `.env` (Docker) or the hosting's environment variables, then rebuild or restart:

   ```bash
   SMTP_HOST=email-smtp.<region>.amazonaws.com   # the SMTP endpoint SES shows
   SMTP_USERNAME=…
   SMTP_PASSWORD=…
   EMAIL_FROM_ADDRESS=noreply@altawoz.com        # on the domain verified in step 1
   EMAIL_FROM_NAME=Oskar Wong
   CONTACT_FORM_TO=you@example.com               # optional, default: the email in theme.config.js
   ```

   STARTTLS on port 587 is used and the server's certificate checked, never falling back to an unencrypted
   connection. For port 465, add `SMTP_PORT=465` and `SMTP_SECURITY=tls`.

4. **While SES is in its sandbox**, it only sends to verified addresses: verify `CONTACT_FORM_TO` (or the site's
   email) under _Identities_, or request production access. The visitors' addresses are only Reply-To, so they don't
   need verifying.

To check it, send yourself a message from `/contact`. If it doesn't arrive, the website's log (`docker logs
personalweb`) says why: `Contact form: can't send emails: …` names a missing setting, and `Contact form: the mail
server didn't take the email: …` gives the server's answer (`535 Authentication Credentials Invalid`: wrong
credentials, or from another region; `554 Message rejected: Email address is not verified`: the sender's domain or,
in the sandbox, the recipient isn't verified). Visitors then see that the message couldn't be sent, with the site's
email address to write to instead.

Against spam, the form has a hidden field that bots fill in (their messages are dropped), and it takes at most 5
messages from one address in 15 minutes and 50 in all.

## Search engines and AI assistants

Every page is rendered as HTML when the site is built, so search engines and AI assistants can read it without running
JavaScript. Each page has a title, a description (`seo.description` in its Markdown file, or SEO in the CMS), a
canonical address and a link preview image (its first image, or `public/og-image.jpg`).

- `robots.txt` and `sitemap.xml` are written by `npm run build` (`next-sitemap.config.js`) for `NEXT_PUBLIC_SITE_URL`,
  `https://www.altawoz.com` by default. `robots.txt` allows every crawler, AI crawlers included.
- The home page describes you and the site as structured data (schema.org `Person` and `WebSite`, with your social
  links); posts and projects as `BlogPosting`.
- `public/llms.txt` summarizes the site for AI assistants. Update it when the projects change.
- Pages with `noindex: true` under `seo` are kept out of search results; add them to `exclude` in
  `next-sitemap.config.js` too. Addresses without a page answer 404.

After a deploy that changes pages, submit `https://www.altawoz.com/sitemap.xml` in
[Google Search Console](https://search.google.com/search-console) (Google Search and AI Overviews) and
[Bing Webmaster Tools](https://www.bing.com/webmasters) (Bing, Copilot and ChatGPT search).

## cult-ui components

The buttons, cards, count-up figures and the light behind the home page are ported from
[cult-ui](https://github.com/nolly-studio/cult-ui) (MIT License). `components/cult/README.md` lists what came from
where, how to add another one, and the license, which has to stay with the code.

## Christmas theme

From **December 1 to January 6** (in each visitor's own time zone) the LockinMinder pages, `/lockinminder` and
`/lockinminder/redeem`, get snowflakes (six-armed ice crystals that turn as they fall) drifting over the page and a Christmas tree with blinking lights, with the app icon as
the present under it. It's the same tree as in the LockinMinder app, and it switches itself off after the holidays.

- The product page turns it on with `holiday: christmas` in `content/lockinminder.md`; any page with the `Product`
  layout can do the same. The pieces are in `components/holiday/` and `lib/holiday.js`.
- Visitors who prefer reduced motion get the tree with steady lights and no snow.
- `?holiday=on` (or `off`) at the end of a page's address previews it on any date, e.g. `/lockinminder?holiday=on`.
  `NEXT_PUBLIC_HOLIDAY_THEME=on` or `off` forces it for the whole site at build time.
