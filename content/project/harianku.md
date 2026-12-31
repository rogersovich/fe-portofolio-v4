---
title: "Harianku"
summary: "<p>A mobile-first app for planning weekly meals, tracking pantry stock and logging workouts. Stock updates when a recipe is cooked, and AI writes a weekly summary. Designed and built solo with Next.js.</p>"
image: "/media/project/1780765887_4523be12-9a19-44eb-95c1-0ba5d8e98e5d.webp"
repositoryUrl: null
websiteUrl: "https://harianku.dimasroger.my.id"
technologies:
  - "Next JS"
  - "Tailwind"
  - "Postgresql"
  - "Auth Google"
publishedAt: "2026-06-07T00:27:03"
updatedAt: "2026-06-07T00:27:03"
isHighlight: true
sortOrder: 2
---
> ## The Problem

Planning meals and exercising regularly is hard to keep up. People run out of ideas for what to cook, buy ingredients they already have, and stop exercising when they can't see their progress.

HarianKu puts meals, pantry stock and workouts in one app that is quick to use on a phone. I designed and built it alone.

---

> ## Key Features

- **Meal planner:** plan breakfast, lunch, dinner and snacks for the week, and reuse plans as templates.

- **Recipes:** save recipes with photos, categories and a rating after cooking.

- **Pantry stock:** ingredients are deducted when a recipe is cooked, with an alert when stock is low.

- **Shopping list:** shows what to buy for the week, minus what is already at home, with an estimated cost.

- **Workout tracker:** log jogging, gym or home workouts with a photo and a weekly target.

- **Streaks and badges:** separate streaks for cooking and workouts.

- **Weekly AI summary:** a short recap of meals, workouts and spending.

- **Sharing:** turn a meal plan into an image for Instagram Stories or Feed.

---

> ## How It Works

- **Unit conversion:** stock converts between grams and kilograms, or millilitres and litres, before it is deducted.

- **Two kinds of streak:** cooking counts different recipes, workouts need a photo. Both reset every Monday, Jakarta time.

- **Share images:** made in the browser from a React component, in 9:16 and 1:1.

- **Admin panel:** badges, starter recipes and announcements can be changed without touching the code.

---

> ## Design Approach

The main rule was **"tap, don't type"**. Pickers, chips and toggles replace long forms, required fields come first, and buttons are large enough for a thumb.

---

> ## Tech Stack

- **Frontend:** Next.js 14, Tailwind CSS, Framer Motion

- **Backend:** Supabase (PostgreSQL), with Google login

- **AI:** Cloudflare Workers AI

- **Images:** Cloudinary

---

> ## Screenshots

![A image](/media/project/1780766758_f91efaa5-8892-46bd-9568-a2712e9b0ffc.webp)![A image](/media/project/1780766768_cc6c7e36-bbd0-4d5a-a891-88ddb01e7873.webp)![A image](/media/project/1780766779_4d4c81a3-f537-4f38-a02a-d4533c913f02.webp)![A image](/media/project/1780766787_05d7d04e-ca34-4caa-ad6e-8c9f05811932.webp)![A image](/media/project/1780766794_d437d4bd-d1fd-4ade-a35a-32b0519d4cfc.webp)
