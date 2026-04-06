# Marketing Swarm 2026

A production-ready multi-agent marketing automation system powered by Antigravity OS.

## Overview
This Next.js application acts as both the Central Dashboard for continuous monitoring, and the backend HTTP Server for the Swarm Orchestrator. 

## To run locally
```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to interact with the orchestration hub.

## Structure
- `src/app/` - Next.js UI Dashboard & API endpoint
- `src/swarm/` - Node.js Agent capabilities (Orchestrator, Content Agent, etc)
