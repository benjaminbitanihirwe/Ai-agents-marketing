import { AgentBase, AgentTask, AgentResult } from './AgentBase';
import { ContentAgent } from './ContentAgent';
import { SocialAgent } from './SocialAgent';
import { CampaignAgent } from './CampaignAgent';
import { LeadGenAgent } from './LeadGenAgent';
import { SEOAgent } from './SEOAgent';
import { AnalyticsAgent } from './AnalyticsAgent';
import { EmailAgent } from './EmailAgent';
import { AdvertisingAgent } from './AdvertisingAgent';
import { ComplianceAgent } from './ComplianceAgent';
import { CrisisAgent } from './CrisisAgent';

export class CampaignOrchestrator extends AgentBase {
  private agents: Map<string, AgentBase> = new Map();

  constructor() {
    super('Campaign Orchestrator', 'Plans campaigns and routes tasks to specialized agents');
    
    // Initialize the full Swarm (10 Specialized Agents)
    this.registerAgent(new ContentAgent());
    this.registerAgent(new SocialAgent());
    this.registerAgent(new CampaignAgent());
    this.registerAgent(new LeadGenAgent());
    this.registerAgent(new SEOAgent());
    this.registerAgent(new AnalyticsAgent());
    this.registerAgent(new EmailAgent());
    this.registerAgent(new AdvertisingAgent());
    this.registerAgent(new ComplianceAgent());
    this.registerAgent(new CrisisAgent());
  }

  registerAgent(agent: AgentBase) {
    this.agents.set(agent.name, agent);
    this.log(`Registered specialized agent: ${agent.name}`);
  }

  async execute(task: AgentTask): Promise<AgentResult> {
    this.log(`Orchestrating new overarching command: ${task.command}`);
    
    // 2026 Feature: LLM-based intent parsing (mocked here based on keywords)
    const keywords = task.command.toLowerCase();
    const tasksToDelegate: { agentName: string; subCommand: string }[] = [];

    if (keywords.includes('content') || keywords.includes('blog') || keywords.includes('video')) {
       tasksToDelegate.push({ agentName: 'Content Creation Agent', subCommand: task.command });
    }
    if (keywords.includes('ad') || keywords.includes('launch') || keywords.includes('spend')) {
       tasksToDelegate.push({ agentName: 'Advertising Agent', subCommand: task.command });
    }
    if (tasksToDelegate.length === 0) {
       // Default to Analytics to assess
       tasksToDelegate.push({ agentName: 'Analytics & Insights Agent', subCommand: 'Analyze request feasibility' });
    }

    const delegationResults: AgentResult[] = [];

    // Execute sub-agents concurrently (The Swarm concept)
    const promises = tasksToDelegate.map(async (delegation) => {
       const agent = this.agents.get(delegation.agentName);
       if (agent) {
         this.log(`Delegating to ${agent.name}...`);
         const result = await agent.execute({
           id: `${task.id}-${delegation.agentName}`,
           command: delegation.subCommand,
           context: task.context
         });
         delegationResults.push(result);
       }
    });

    await Promise.all(promises);

    this.log(`All sub-tasks completed for ${task.id}. Consolidating results.`);

    return {
      taskId: task.id,
      status: 'success',
      output: {
        summary: `Successfully orchestrated ${delegationResults.length} agents.`,
        details: delegationResults
      },
      confidence: 0.92
    };
  }
}
