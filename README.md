# ⚡ n8n Workflow Automation Platform

> **Automate everything. Connect anything. Ship faster.**

Full-featured n8n-style workflow automation dashboard — visual workflow builder, execution logs, template library, and integration management — built with Next.js 15 and React Flow.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-nackin--n8n--automation.vercel.app-4f46e5?style=flat-square&logo=vercel)](https://nackin-n8n-automation.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![React Flow](https://img.shields.io/badge/React_Flow-FF0072?style=flat-square&logo=react&logoColor=white)](https://reactflow.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

> ⚠️ **Demo Version** — Based on a production system built for a real client. Sensitive data and proprietary business logic have been removed.

---

## 📸 Screenshots

| Workflow List | Visual Builder | Execution Logs |
|---|---|---|
| `public/screenshot-workflows.png` | `public/screenshot-builder.png` | `public/screenshot-logs.png` |

---

## ✨ Features

| Feature | Status |
|---------|--------|
| 🗂 Workflow list with status, success rate & run count | ✅ |
| 🔨 Visual drag-and-drop workflow builder (React Flow) | ✅ |
| 📋 Execution log with status, duration & error details | ✅ |
| 📦 Template library with one-click clone | ✅ |
| 🔗 Integration connection management | ✅ |
| 📊 Dashboard with automation KPIs | ✅ |
| ▶️ Manual workflow trigger from UI | ✅ |
| 🌙 Dark / light mode | ✅ |
| 📱 Mobile-first responsive layout | ✅ |

### Workflow Templates

- **Lead Enrichment + Routing** — Enrich new leads via Clearbit, score them, route to the right rep
- **Invoice Processing** — OCR invoices, extract data, sync to accounting
- **Social Media Scheduler** — Draft with AI, schedule across platforms
- **Support Ticket Triage** — Classify tickets, assign priority, notify team

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Visual Builder** | React Flow |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Theming** | next-themes |
| **Deployment** | Vercel |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/nackin-io/nackin-n8n-automation.git
cd nackin-n8n-automation
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
nackin-n8n-automation/
├── app/
│   ├── layout.tsx                      # Root layout
│   └── (platform)/
│       ├── layout.tsx                  # Platform shell with sidebar
│       ├── page.tsx                    # Dashboard overview
│       ├── workflows/
│       │   ├── page.tsx                # Workflow list
│       │   └── [id]/page.tsx           # Workflow detail + execution log
│       ├── create/page.tsx             # Visual workflow builder
│       ├── templates/page.tsx          # Template library
│       └── connections/page.tsx        # Integration management
├── components/
│   ├── layout/
│   │   ├── app-shell.tsx               # Sidebar navigation
│   │   └── theme-toggle.tsx            # Dark/light switch
│   └── ui/                             # UI primitives
├── lib/
│   ├── mock-data.ts                    # Typed mock workflows, logs, templates
│   └── utils.ts                       # cn() utility
├── public/
├── next.config.ts
└── tsconfig.json
```

---

## 🎯 Key Screens

| Screen | Description |
|--------|-------------|
| **Dashboard** | KPI strip: active workflows, runs today, success rate, items processed |
| **Workflows** | Sortable list with status badges, last run, and quick actions |
| **Builder** | React Flow canvas with node palette, drag-and-drop wiring |
| **Execution Log** | Per-workflow run history with duration and error messages |
| **Templates** | Categorized library with setup time and one-click clone |
| **Connections** | OAuth connection status for 15+ integrations |

---

## 📊 Platform KPIs (Demo)

| Metric | Value |
|--------|-------|
| Active workflows | 12 |
| Runs today | 3,847 |
| Success rate | 97.3% |
| Items processed | 28,419 |

---

## 🧪 Tests

```bash
npm run test
```

Tests cover mock data schemas, utility functions, and component rendering.

---

## 📄 License

MIT — free for personal and commercial use.

---

> Built by [**Nackin**](https://nackin.io) — AI Engineering & Full-Stack Development Studio
