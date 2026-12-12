---
layout: Post
title: Three products, one backend
description: Hockolic, VGems AI and the Vigor wholesale website share one backend on AWS. An animated map follows nine flows through it, from app requests to the jobs where Claude does the web research.
date: '2026-12-11'
# Listed under "Featured" on the home page
featured: true
tags:
  - architecture
  - spring-boot
  - payload-cms
images:
  - src: /diagrams/three-products-one-backend/cover.jpg
    alt: A transit-map style diagram of Hockolic, VGems AI, the Vigor website and the CMS editors, and the servers they share
seo:
  title: 'Three Products, One Backend: Hockolic, VGems AI and the Vigor Website'
  description: An animated map of the backend behind two iPhone apps and a wholesale website, with Spring Boot APIs, one Payload CMS, Redis, PostgreSQL and MongoDB on AWS, and Claude for web research.
---

Hockolic, VGems AI and the Vigor wholesale website look like three separate products, but they share one backend that I
built and run on AWS. The map below follows nine flows through it, drawn like a metro map: each product is a coloured
line, each server a station, and each request a train.

<Embed
  src="/diagrams/three-products-one-backend/index.html"
  title="Three products, one backend: an animated map of nine flows through the servers behind Hockolic, VGems AI and the Vigor website"
  width={1080}
  height={1350}
  caption="The map plays through the nine flows in about 75 seconds, then starts again"
/>

### The nine flows

**Hockolic** (red), with its own Spring Boot API, HockeyPoolCap:

1. **Opening a fantasy league.** The API finds the league and every player's points in Redis. A hit is one read: no
   CMS call, no SQL.
2. **The nightly NHL import, at 3 a.m.** The API pulls last night's games into PostgreSQL, counts every fantasy
   league's points, posts the totals to the CMS and clears the cache.
3. **Weekly injury reports.** A Python job on the server has Claude read each team's injury news. The API saves it,
   works out the LTIR cap relief and clears the cache, and editors check the reports in the CMS.

**VGems AI** (blue), with awoz-api, also Spring Boot:

4. **Asking Vigor AI.** awoz-api keeps the conversation in Payload CMS, then asks Claude or OpenAI and sends the answer
   back.
5. **Trade shows and exhibitors, every Monday.** Claude searches the web for gem and jewellery trade shows and reads
   each show's official exhibitor list. They go into the CMS, and the app reads them through Redis.
6. **Market prices, every four hours.** awoz-api saves metal and oil prices from API Ninjas in the CMS. On Mondays,
   Claude drafts an article on the week's biggest price move for the team to check and publish.
7. **A business chat message.** awoz-api saves it in PostgreSQL and announces it on Redis, so the other person's open
   app shows it at once. A push notification goes out through Firebase too.

**The Vigor website** (green), a React and Express site:

8. **A buyer opens a page.** Pages are drawn on the server from CMS content kept for 60 seconds. Logins go through
   awoz-api, so one account works in the app and on the website.

**The CMS editors** (amber):

9. **Publishing in Payload CMS.** Claude's market news drafts wait here until someone checks them. Publishing saves to
   MongoDB, and the CMS tells the website to refresh that page straight away.

### What they share

- **One Payload CMS** on Next.js, with MongoDB, holds the content of all three products, and it's where the team
  checks everything an AI wrote before it's published.
- **Two Spring Boot 4 APIs** on Java 21, one per app, share **PostgreSQL** on Amazon RDS and **Redis** for caches and
  live chat events.
- **nginx** takes every request in. Everything behind it is on a private network on AWS.
- **Outside services** each do one job: the NHL's stats API, Claude (or OpenAI for chat), API Ninjas for market
  prices, and Firebase for push notifications to Apple devices.

Sharing one CMS, and one account between VGems AI and the website, means a fix or a new kind of content is made once
for every product, and a person still reviews what Claude finds before anyone sees it.

More about the apps themselves: [Hockolic is now on the App Store](/blog/news/hockolic-is-on-the-app-store) and
[Introducing VGems AI](/blog/news/introducing-vgems-ai).
