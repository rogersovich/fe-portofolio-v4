---
title: "Axdif"
summary: "<p>A workforce management platform for tasks, attendance, leave, overtime and claims. I work on the frontend and upgraded it from Angular 12 to 22, and also build backend features in Go and Laravel.</p>"
image: "/images/projects/axdif-cover.webp"
projectType: "Work"
repositoryUrl: null
websiteUrl: "https://axdif.com/"
technologies:
  - "Angular"
  - "Typescript"
  - "Tailwind"
  - "Firebase"
  - "Golang"
  - "Laravel"
publishedAt: "2026-12-31T18:00:00"
updatedAt: "2026-12-31T18:00:00"
isHighlight: true
sortOrder: 0
---
::demo-video{src="/videos/axdif-motion.mp4" poster="/images/projects/axdif-motion-poster.webp" label="Short motion video about Axdif: tasks, claims, AI and the Angular upgrade"}
::

> ### The Problem

Companies often use separate tools for tasks, attendance, leave and expense claims. **Axdif**, a product by Elabram, puts them in one app: employees submit requests, managers approve them, and HR gets the reports.

I joined in September 2023 as a **Frontend Developer**. Since 2026 I also build backend features. So far I have completed more than **1,200 tasks**, from new features to fixes and releases.

---

> ### What I Built

#### Task Management

- Board and list views, with columns people can arrange, hide and minimize.

- Custom fields for text, numbers and money, with totals in the list view.

- Task summary, project import and duplication, and a trash that keeps deleted tasks for 30 days.

- Follow, comment and reply with images or files, updated in real time through Firebase.

#### HR and Finance

- Leave, overtime, attendance, claims and cash advance, from submission to approval.

- Contract extension, including approval of several contracts at once.

- Excel import with a validation step, and export to Excel and PDF.

- Settings for limits and approval rules by company, department or employee level.

#### Booking and Mood Dashboard

- Meeting room booking with a timetable, plus admin pages to manage rooms.

- A mood dashboard with charts, response totals and a summary of the reasons behind each mood.

#### AI Features

- A coach that analyzes a user's performance.

- Suggestions for which tasks to do first each day.

- An assistant that helps write task titles and descriptions.

#### Backend

- Moved the department APIs to Go, including bulk delete, import and export.

- Built onboarding, claim and support features in Go and Laravel.

---

> ### Highlight: Angular 12 to 22

I upgraded the main web app from Angular 12 to 22, ten major versions. The work included:

- Moving to standalone components, signals and the new control flow syntax.

- Updating TypeScript, NgRx, Firebase and the build tool.

- Loading large libraries, such as the Excel one, only when a page needs them.

---

> ### Challenges

- **Large tables:** leave, claim, attendance and team pages show many columns and rows. I rebuilt them with AG Grid, with multi-column filters and saved presets.

- **Slow lists:** opening the next or previous request on a detail page reloaded too much data. I improved this for leave, claims and cash advance.

- **A task page that kept growing:** I split comments, subtasks, attachments and project cards into reusable components.

---

> ### Tech Stack

- **Frontend:** Angular, TypeScript, NgRx, RxJS, PrimeNG, AG Grid, Tailwind CSS

- **Backend:** Go, Laravel

- **Real-time:** Firebase

- **Testing:** Playwright

---

> ### Screenshots

All screenshots use a test account with sample data. The task board is filled with illustrated sample tasks.

#### Task Board

![Axdif task board with sample tasks in four columns](/images/projects/axdif-task-board.webp)

#### Home

![Axdif home page with monthly summary and pending requests](/images/projects/axdif-home.webp)

#### Claim List

![Axdif claim list with column filters and status tabs](/images/projects/axdif-claim-list.webp)

#### Claim Detail

![Axdif claim detail with amounts and custom fields](/images/projects/axdif-claim-detail.webp)

#### Team Attendance

![Axdif team attendance table](/images/projects/axdif-team.webp)

---

> ### Note

Axdif is my employer's product, so this page only covers my role and general features. It does not include customer data.
