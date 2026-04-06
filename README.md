
Overview
Marketing Swarm 2026 is a dual‑purpose application:

Central Dashboard – A real‑time Next.js UI for monitoring agent health, reviewing generated content, and manually triggering campaigns.

Swarm Orchestrator – A backend API that coordinates a fleet of Node.js agents, each responsible for a discrete marketing function (content generation, SEO analysis, social posting, etc.).

The system is built on Antigravity OS, a runtime for autonomous agent swarms, ensuring fault tolerance, state persistence, and inter‑agent communication.

Architecture
text
┌─────────────────────────────────────────────────────────┐
│                    End User / Marketer                   │
└─────────────────────┬───────────────────────────────────┘
                      │ HTTP / WebSocket
┌─────────────────────▼───────────────────────────────────┐
│              Next.js App (port 3000)                     │
│  ┌─────────────────┐      ┌──────────────────────────┐  │
│  │   React UI      │ ───► │   API Routes (app/api/)   │  │
│  │  (Dashboard)    │ ◄─── │   - /api/orchestrate      │  │
│  └─────────────────┘      │   - /api/agents/status    │  │
│                           │   - /api/campaigns        │  │
│                           └────────────┬─────────────┘  │
└─────────────────────────────────────────┼───────────────┘
                                          │
┌─────────────────────────────────────────▼───────────────┐
│                Swarm Runtime (Node.js)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Orchestrator │  │ Content Agent│  │   Social     │  │
│  │   Agent      │  │              │  │   Agent      │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
│         │                 │                 │          │
│  ┌──────▼───────┐  ┌──────▼───────┐  ┌──────▼───────┐  │
│  │   Analyst    │  │   SEO        │  │  Audience    │  │
│  │   Agent      │  │   Agent      │  │   Agent      │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                         │
│              Antigravity OS Core (State, Logs, Health)  │
└─────────────────────────────────────────────────────────┘
Next.js serves the dashboard and acts as an API gateway.

Swarm agents run as Node.js processes (or serverless functions) and communicate via the orchestrator.

State is maintained in memory (or optionally a Redis/DB for production) and persisted across restarts.

Key Features
Multi‑agent orchestration – Route tasks to specialized agents (content, social, SEO, analytics).

Real‑time dashboard – Monitor agent status, campaign progress, and output logs.

Human‑in‑the‑loop – Approve or reject AI‑generated content before publishing.

Campaign management – Create, schedule, and track multi‑channel campaigns.

Extensible – Add new agents by dropping a file into src/swarm/agents/.

Audit logging – Every action is logged with timestamp and agent ID.

Type‑safe – Full TypeScript coverage across UI and backend.

Tech Stack
Category	Technologies
Frontend	Next.js 14, React 18, TypeScript, Lucide React (icons), CSS Modules
Backend	Next.js API Routes, Node.js, Antigravity OS runtime
Agents	Custom Node.js modules, event‑driven communication
Build Tools	TypeScript compiler, Next.js CLI
Dev	npm, ts-node, nodemon (optional)
Getting Started
Prerequisites
Node.js 18.17 or later

npm 9.x or later
Installation
bash
# Clone the repository
git clone https://github.com/your-org/marketing-swarm.git
cd marketing-swarm

# Install dependencies
npm install
Running Locally
bash
npm run dev
The application will start on http://localhost:3000.

Dashboard → http://localhost:3000

API Explorer → http://localhost:3000/api

To run in production mode:

bash
npm run build
npm start
Project Structure
text
marketing-swarm/
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── page.tsx             # Dashboard homepage
│   │   ├── layout.tsx           # Root layout
│   │   ├── globals.css          # Global styles
│   │   ├── api/                 # API routes
│   │   │   ├── orchestrate/route.ts   # Trigger swarm execution
│   │   │   ├── agents/status/route.ts # Get agent health
│   │   │   └── campaigns/route.ts     # CRUD for campaigns
│   │   └── components/          # Reusable UI components
│   │       ├── AgentCard.tsx
│   │       ├── CampaignList.tsx
│   │       └── LogViewer.tsx
│   ├── swarm/                   # Agent runtime
│   │   ├── orchestrator.ts      # Main orchestration logic
│   │   ├── agents/              # Individual agents
│   │   │   ├── contentAgent.ts
│   │   │   ├── socialAgent.ts
│   │   │   ├── seoAgent.ts
│   │   │   └── analyticsAgent.ts
│   │   ├── types.ts             # Shared TypeScript interfaces
│   │   └── antigravity.ts       # Antigravity OS wrapper
│   └── lib/                     # Utility functions
│       ├── logger.ts
│       └── redis.ts             (optional)
├── public/                      # Static assets
├── next-env.d.ts                # Next.js TypeScript references
├── next.config.js               # Next.js configuration
├── tsconfig.json                # TypeScript config
├── package.json
└── README.md
Agents
The swarm currently includes five core agents. Each agent is a self‑contained Node.js module that exports an execute function.

Agent	Responsibility	Input	Output
Orchestrator	Routes tasks to appropriate agents, manages workflow state, handles failures.	{ task, context }	{ status, nextSteps, data }
Content Agent	Generates blog posts, social captions, email copy using LLMs.	{ topic, tone, length }	{ content, suggestions }
Social Agent	Schedules and posts to social platforms (Twitter, LinkedIn, etc.) via APIs.	{ message, platform, media }	{ postId, status }
SEO Agent	Analyzes keywords, suggests meta tags, checks readability.	{ url, keywords }	{ seoScore, recommendations }
Analytics Agent	Pulls campaign metrics from Google Analytics, Meta Ads, etc.	{ campaignId, dateRange }	{ impressions, clicks, roas }
Adding a New Agent
Create a new file in src/swarm/agents/, e.g., emailAgent.ts.

Implement the required interface:

typescript
import { AgentInput, AgentOutput } from '../types';
export async function execute(input: AgentInput): Promise<AgentOutput> {
  // your logic
  return { status: 'success', data: {...} };
}
Register the agent in orchestrator.ts by adding it to the agent registry.

Restart the dev server.

Dashboard UI
The dashboard provides a bird's‑eye view of swarm activity.

Main Sections
Agent Health – Green/yellow/red status indicators, last heartbeat, task count.

Active Campaigns – List of ongoing campaigns with progress bars.

Log Stream – Real‑time event log (via WebSocket or polling).

Manual Trigger – Form to submit a custom task (e.g., “Generate a blog post about AI in marketing”).

Approval Queue – Pending human reviews for generated content.

Navigation
/ – Dashboard overview

/campaigns – Manage and create campaigns

/agents – Detailed view of each agent’s configuration and logs

/settings – API keys, thresholds, notification preferences

API Endpoints
All endpoints are under /api. Responses are JSON.

Method	Endpoint	Description	Example Body
POST	/api/orchestrate	Execute a swarm task.	{ "taskType": "content", "payload": { "topic": "SEO" } }
GET	/api/agents/status	Return status of all registered agents.	–
GET	/api/agents/status/:id	Status of a single agent.	–
POST	/api/campaigns	Create a new campaign.	{ "name": "Spring Sale", "tasks": [...] }
GET	/api/campaigns	List all campaigns.	–
POST	/api/approvals	Submit human approval decision.	{ "taskId": "123", "approved": true, "comment": "LGTM" }
GET	/api/logs	Retrieve recent logs (query: ?limit=50).	–
Note: All endpoints require an Authorization: Bearer <token> header in production (see Configuration).

Configuration
Create a .env.local file in the root directory:

env
# Antigravity OS
ANTIGRAVITY_API_KEY=your_key_here
ANTIGRAVITY_ENDPOINT=https://api.antigravity.os

# Optional Redis for state persistence
REDIS_URL=redis://localhost:6379

# API Authentication (optional)
API_TOKEN=supersecret

# Social Media API Keys (for Social Agent)
TWITTER_BEARER_TOKEN=xxx
LINKEDIN_CLIENT_ID=xxx

# Analytics
GA_PROPERTY_ID=123456
Load these in your app via process.env.

Deployment
Deploy to Vercel (Recommended)
bash
npm run build
# Then push to a Git repo connected to Vercel
Vercel automatically detects Next.js and deploys both frontend and API routes. For agent background processes, you may need to enable serverless functions or use a separate Node.js host for long‑running agents.

Deploy on a VM (Docker)
A sample Dockerfile:

dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
Build and run:

bash
docker build -t marketing-swarm .
docker run -p 3000:3000 --env-file .env.local marketing-swarm
Production Considerations
Use a reverse proxy (nginx, Caddy) for SSL termination.

Set NODE_ENV=production.

For high availability, deploy multiple instances behind a load balancer and use a shared Redis instance for swarm state.

(Optional) Redis – for persistent swarm state in production
