export interface AgentTask {
  id: string;
  command: string;
  context?: any;
}

export interface AgentResult {
  taskId: string;
  status: 'success' | 'failed' | 'requires_human';
  output: any;
  confidence: number;
}

export abstract class AgentBase {
  public name: string;
  public role: string;

  constructor(name: string, role: string) {
    this.name = name;
    this.role = role;
  }

  // Each specialized agent must implement this
  abstract execute(task: AgentTask): Promise<AgentResult>;

  protected log(message: string) {
    console.log(`[${this.name}] ${message}`);
  }
}
