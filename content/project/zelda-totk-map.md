---
title: "Zelda TOTK Map"
summary: "<p>An interactive fan-made map for Zelda: Tears of the Kingdom. Explore the sky, surface and depths, track what you have found, and plan armor upgrades. Built with React, TypeScript and Leaflet.</p>"
image: "/images/projects/zelda-totk-map-cover.webp"
repositoryUrl: null
websiteUrl: "https://zelda-totk-map.dimasroger89.workers.dev/"
technologies:
  - "React Js"
  - "Typescript"
  - "Tailwind"
publishedAt: "2026-11-18T18:00:00"
updatedAt: "2026-12-31T18:00:00"
isHighlight: false
sortOrder: 6
---
> ### The Problem

The world of Tears of the Kingdom has three layers, with more than a thousand things to find. It is easy to lose track of what you have already done.

This map puts all three layers in one place and remembers your progress.

---

> ### Key Features

- **Three layers:** switch between sky, surface and depths, or jump through a chasm straight to the matching spot below.

- **More than 2,400 markers:** shrines, lightroots, Korok seeds, caves, wells, bosses and more, with filters for each type.

- **Progress tracker:** mark what you have found and hide it from the map.

- **Armor planner:** 10 armor sets with their locations and upgrade materials.

- **Farming routes:** four step-by-step routes for collecting rare materials.

- **Custom pins and links:** add your own pins, or share a link that opens on one marker.

- **Optional account:** play as a guest, or log in to save progress to the cloud.

---

> ### Challenges

- **Thousands of markers:** showing them all at once made the map unreadable. Nearby markers are grouped, while important places such as shrines always stay visible.

- **Slow map images:** the map is made of many small image tiles. They are saved in the browser after the first visit, so they load faster next time.

---

> ### Tech Stack

- **Frontend:** React 18, TypeScript, Leaflet, Zustand, Tailwind CSS, Vite

- **Backend:** Cloudflare Workers, Cloudflare D1

---

> ### Screenshots

#### All Markers

![Surface map with all marker types turned on](/images/projects/zelda-totk-map-markers.webp)

#### The Depths

![Depths map with a chasm marker open](/images/projects/zelda-totk-map-depths.webp)

#### Armor Planner

![Armor planner listing armor sets and where to find each piece](/images/projects/zelda-totk-map-armor.webp)

---

> ### Note

This is a fan project and is not affiliated with or endorsed by Nintendo. Map imagery © Nintendo, served by ZeldaMods. Icons by Lorc and Delapouite from game-icons.net (CC BY 3.0).
