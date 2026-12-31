---
title: "Kereta Jalur 12"
summary: "<p>A free 3D horror game in the browser, set on the last commuter train out of Bogor. Check every passenger against the list before you let them in, because some of them are not human. Built with Three.js.</p>"
image: "/images/projects/kereta-jalur-12-cover.webp"
repositoryUrl: null
websiteUrl: "https://kereta-jalur-12.dimasroger89.workers.dev/"
technologies:
  - "Javascript"
  - "HTML"
  - "CSS"
publishedAt: "2026-12-26T18:00:00"
updatedAt: "2026-12-27T18:00:00"
isHighlight: true
sortOrder: 2
---
> ### The Idea

It is 00.47. The last train is leaving, and yours is the only door that still opens. Humans may board. Anything else has to stay outside.

The game takes place on Greater Jakarta's commuter lines, with passengers you would really meet there: an office worker, a market seller, a motorcycle taxi driver, a student. It is in Indonesian and runs in the browser with nothing to install.

---

> ### How It Plays

- **Compare:** each passenger stops at your door. Check five features, such as eyes, headwear and what they carry, against the passenger list.

- **Decide:** let them in or close the door before time runs out. You get 15 seconds on Easy, 12 on Medium and 9 on Hard.

- **Survive:** let the wrong one in and you lose one of three lives.

---

> ### Key Features

- **14 characters**, each with a normal and an anomaly form. Their features are shuffled every trip.

- **Three train lines** based on the real Red, Blue and Green routes. Players choose where to start and where to go.

- **Morning news** at the end of a trip, telling what happened to the people you let in, left behind or turned away.

- **Anomaly notebook** that collects the creatures you have met, with their stories.

- **Result card** that players can save as an image or share.

- **Phone support** with on-screen buttons in landscape mode.

---

> ### Challenges

- **Smooth loading:** building a full 3D station at once made the game stutter. Stations and passengers are now built in small steps, starting while the menu is open.

- **Slower devices:** the game lowers its resolution when the frame rate drops, and raises it again once it runs smoothly.

- **Fair scares:** anomalies look normal from a distance and only change as they get closer. The harder the level, the smaller the differences.

---

> ### Tech Stack

- **Game:** Three.js, JavaScript, HTML, CSS

- **Hosting:** Cloudflare Workers

- **Player statistics:** Cloudflare D1, without names or IP addresses, deleted after 90 days

---

> ### Screenshots

#### Choosing a Trip

![Train ticket menu with line, start, destination and difficulty](/images/projects/kereta-jalur-12-ticket.webp)

#### A Passenger Arrives

![View from inside the train as an old man walks up to the open door](/images/projects/kereta-jalur-12-arrival.webp)

#### Checking the List

![Old man at the door next to the passenger list with five features](/images/projects/kereta-jalur-12-check.webp)

---

> ### Note

This is a work of fiction and is not affiliated with KAI or KAI Commuter.
