---
title: "Kalend"
summary: "<p>A calendar for Indonesia and Malaysia that helps people plan leave and long weekends. Includes a leave optimizer, Javanese calendar, PDF export and a public holiday API. Designed and built solo with Next.js.</p>"
image: "/media/project/1780761774_1016bba0-37d2-4cd8-9813-388ad862e7dc.webp"
repositoryUrl: null
websiteUrl: "https://kalend.dimasroger.my.id/"
technologies:
  - "Next JS"
  - "Typescript"
  - "Tailwind"
  - "Postgresql"
  - "Supabase"
  - "Prisma ORM"
  - "Auth Google"
publishedAt: "2026-06-06T22:58:15"
updatedAt: "2026-06-07T00:28:40"
isHighlight: true
sortOrder: 1
---
> ## The Problem

Most Indonesian digital calendars only show public holidays. They don't help you decide when to take leave.

Kalend combines official holidays, the Javanese calendar and planning tools for office workers in Indonesia and Malaysia. It also gives developers holiday data through an API. I designed and built it alone in about six weeks, part-time.

---

> ## Key Features

- **Calendar:** year, month and day views with national holidays, joint leave and Javanese dates.

- **Long weekends:** finds every long weekend in the year, with a filter for its length.

- **Leave optimizer:** suggests which days to take off to get the longest break from the fewest leave days.

- **Date calculator:** date differences, working days, day names and age.

- **Weton checker:** calculates the Javanese weton and neptu for any date from 1900 to 2100.

- **Public API:** free for up to 100 requests a day, with documentation and API keys.

- **PDF export:** download any month as an A4 calendar.

- **Accounts:** save personal events and check API usage.

---

> ## How It Works

- **Fast calendar pages:** each year and month is generated in advance, so pages don't wait for the server.

- **Weton without a database:** it is calculated in the browser from one known reference date.

- **Two countries, one data model:** a holiday can be national or belong to one region, which Malaysia needs.

- **Yearly updates:** I add new holidays through an admin page that shows a preview before importing.

---

> ## Challenges

- **Clear URLs:** the default calendar and the country calendars could clash. I solved it by always using a country prefix, such as `/id/2026` and `/my/2026`.

- **Leave optimizer:** it has to compare many combinations of leave days and still run quickly in the browser.

- **Scope:** I had planned more than 13 features, so I separated must-haves from extras to finish on time.

---

> ## Tech Stack

- **Frontend:** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui

- **Backend:** Supabase (PostgreSQL), Prisma

- **Login:** Google and email, with Supabase Auth

- **Other:** Resend, React PDF, Mintlify, Vercel

---

> ## Screenshots

![A image](/media/project/1780762441_6b9c4776-85d7-449a-8e44-87c2f9e64686.webp)![A image](/media/project/1780762466_17c9c265-da99-4d2a-877c-f8854b745a25.webp)![A image](/media/project/1780762482_32bb9ad8-6b7e-4369-9fc5-7d6e7d9ed808.webp)![A image](/media/project/1780762489_90cd2b7b-745b-4353-a82f-c5ca0efb2912.webp)
