---
layout: Post
title: Introducing VGems AI, an assistant for the gem and jewellery trade
description: VGems AI 4.0, the app I built for Vigor Gems, puts an AI assistant, the year's gem and jewellery trade shows, precious metal prices, Vigor's catalogue and a business chat in one app for iPhone and iPad.
date: '2026-11-30'
# Listed under "Featured" on the home page
featured: true
tags:
  - news
  - swiftui
  - ai
images:
  - src: /projects/vgems-ai/banner.jpg
    alt: VGems AI for iPhone and iPad, version 4.0
seo:
  title: VGems AI 4.0, an AI Assistant and Business App for the Gem and Jewellery Trade
  description: VGems AI brings an AI assistant, gem and jewellery trade shows, gold, silver, platinum and palladium prices, the Vigor catalogue and a business chat that reads documents together on iPhone and iPad.
---

VGems AI is the app I built for Vigor Gems and the people it does business with: buyers, suppliers and everyone else
in the gem and jewellery trade. Version 4.0 puts an AI assistant, the year's trade shows, precious metal prices,
Vigor's catalogue and a business chat in one app, for iPhone and iPad.

---

### Five tabs

- **Home.** Ask VGems AI a question, from a product to a quote, and see the trade shows happening right now,
  highlighted products and Vigor's services.
- **Events.** Gem and jewellery trade shows around the world in the next 12 months, soonest first, with their dates,
  venue and map, who exhibits, and company profiles with their past editions. New shows are added every week.
- **Products.** Vigor's catalogue, with search and filters, product sheets as PDFs, prices once you sign in, and a
  cart.
- **Research.** Gold, silver, platinum and palladium prices with their history, market news with a weekly note on the
  biggest move, and offers seen online. Each month you can call whether a price will go up or down, and see how your
  call did at the end of the month.
- **Messages.** Chat with your colleagues, and add buyers and suppliers as contacts with your QR code. Groups,
  documents, quotations and signature requests arrive the moment they're sent.

Widgets on the Home Screen show the next trade show, products and prices, and notifications open the tab they're about.

### Vigor AI, and Vigor Gold

Questions about Vigor's products, quotes, orders and services are always answered, free. Other questions come out of
an allowance that every account has. **Vigor Gold** is a subscription that makes that allowance much bigger. It
belongs to your Vigor account, so it works in the app and on the Vigor website, and you can cancel it anytime.

### Documents, read on your iPhone

Send a PDF in a chat and VGems AI summarizes it on the iPhone itself, with Apple Intelligence: what kind of document
it is, a short summary and its main points. For a quotation, an invoice, a purchase order or a proposal, it also pulls
out the number, the companies, the dates, the lines and the amounts, and warns you when the sums don't add up. The
document never goes to an AI service: every value it shows is checked against the document's own text.

### Private and secure

Sign in with a passkey or Face ID; a new device also asks for a code sent to your email. Usage analytics stay off
until you turn on **Share App Usage** in Settings.

---

### Built with

- **Swift and SwiftUI** for iPhone and iPad, with **WidgetKit** widgets and **StoreKit 2** for Vigor Gold
- **Apple's Foundation Models** for the on-device document summaries
- **awoz-api**, the app's own server, for accounts, chats, prices and Vigor AI, which asks Claude or OpenAI, so no AI
  key is ever in the app
- **Payload CMS** for the trade shows, the catalogue, market news and push notifications, with new trade shows found by
  Claude every week
- **Firebase** for push notifications

Want to try VGems AI, or talk about an app like it for your business? I'd love to hear from you.

<Button href="/contact" size="sm">Get in touch</Button>
