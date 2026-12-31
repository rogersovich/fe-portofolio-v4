---
title: "Dashboard PLN"
summary: "<p>Project monitoring dashboard for PLN, Indonesia's state electricity company. I built role-based access, S-curve reports, three-level e-signature approval and Excel import/export. Built with Vue, Laravel and PostgreSQL.</p>"
image: "/media/project/1780664622_18c8f6e5-041e-434f-8218-fb0904a5517d.webp"
repositoryUrl: null
websiteUrl: null
technologies:
  - "Vue "
  - "Pinia"
  - "Postgresql"
  - "Laravel"
  - "Vuetify"
publishedAt: "2025-04-13T20:41:12"
updatedAt: "2026-06-07T00:13:59"
isHighlight: false
sortOrder: 5
---
> ### The Problem

PLN, Indonesia's state electricity company, runs many infrastructure projects at the same time. Internal teams, vendors and approval committees all need project data, but each should only see what concerns them. Reports and approvals were handled manually, which was slow and led to mistakes.

I built this dashboard as a **Full Stack Developer**, from scratch.

---

> ### What I Built

- **Role-based access:** separate permissions for super admins, project admins, vendors and approval committees. A vendor never sees another vendor's data.

- **Three-level approval:** documents are e-signed in order, from field to regional to head office. The system blocks anyone who tries to skip a level, and sends a notification at each stage.

- **Project overview:** active projects, completion rate, S-curve reports and milestone timelines.

- **Search and filters:** find projects by status, region or budget, and sort by any column.

- **Bulk updates:** Excel import and export, with data synced to PLN's SAP system.

- **Activity log:** records who changed what, and when.

---

> ### Challenges

- **Slow dashboard:** the first version took too long to load. I added database indexes, caching, lazy-loaded charts and pagination.

- **Confusing filters:** vendors struggled with the filters, so I added tooltips and a quick search bar.

---

> ### Tech Stack

- **Frontend:** Vue.js, Pinia, Vuetify, Chart.js

- **Backend:** Laravel, PostgreSQL, JWT authentication

---

> ### Screenshots

![A image](/media/project/1780664604_338ac7b9-da4f-4a34-b6c2-1cd0e42db683.webp)![A image](/media/project/1780664673_d01e39df-25dc-4be8-ba47-856d9a39ad06.webp)![A image](/media/project/1780664688_75b6c7cc-6598-417c-b97b-5cd6605a82e5.webp)![A image](/media/project/1780664716_2c86ee9a-08c8-4ec0-abdf-18679ada7b8c.webp)![A image](/media/project/1780664730_d620e3a0-22e5-430b-a9e2-4657fd9a1ade.webp)![A image](/media/project/1780664741_f4a7cc85-2c2a-4b38-86b5-4f42e677e1f7.webp)![A image](/media/project/1780664753_ce8b2a77-68d5-45ff-b4a4-97d5cfc73d12.webp)
