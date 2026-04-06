import { NextResponse } from 'next/server';
import { CampaignOrchestrator } from '../../../swarm/Orchestrator';

// Initialize the Orchestrator on the server
const orchestrator = new CampaignOrchestrator();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { command, context } = body;

    if (!command) {
      return NextResponse.json({ error: 'Command is required' }, { status: 400 });
    }

    // Execute the overarching task through the orchestrated swarm
    const result = await orchestrator.execute({
      id: `task_${Date.now()}`,
      command,
      context
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Swarm execution error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
