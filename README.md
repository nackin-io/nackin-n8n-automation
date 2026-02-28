# Nackin n8n/Make Workflow Automation Platform (Demo)

[![Live Demo](https://img.shields.io/badge/Demo-View%20Live-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://nackin-n8n-automation.vercel.app)

A polished portfolio demo of a workflow automation platform inspired by **n8n** and **Make**.

This project is fully mocked for presentation: no real n8n backend, no real third-party API calls, and no persistent storage.

## Features

- Dashboard with key metrics:
  - Workflows running
  - Executions today
  - Items processed
  - Errors
  - Estimated time saved
- Workflow list view with card-based summaries:
  - Name
  - Status (active, paused, error)
  - Last run
  - Success rate
  - Node count
- Workflow detail page with a visual node graph editor (React Flow hero)
- Execution log table with status, duration, items processed, and errors
- Template gallery with one-click mock "Use Template"
  - Lead Nurturing
  - Invoice Processing
  - Social Media Posting
  - Customer Onboarding
  - Support Ticket Routing
- Connections page for integrations:
  - Gmail, Slack, Stripe, HubSpot, Shopify, Notion, Airtable, WhatsApp
- Create Workflow wizard (mock):
  - Name
  - Trigger type
  - Description
- Dark/light mode
- Mobile responsive layout

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui-style component architecture
- React Flow
- Recharts
- Lucide React icons
- next-themes

## Nackin Branding

Built as a **Nackin** portfolio experience to demonstrate automation platform UX and frontend execution quality.

## Disclaimer

This is a demo application for portfolio purposes only.

- All workflows, logs, connections, and analytics are mock data.
- No real automations are executed.
- No external integration credentials are used.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```
