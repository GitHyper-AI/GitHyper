import { AgentConfig } from './types';

/**
 * GitHyper Client - API Client for GitHyper Network
 */
export class GitHyperClient {
  private apiKey: string;
  private baseUrl: string;
  private config: AgentConfig;

  constructor(apiKey: string, config?: Partial<AgentConfig>) {
    this.apiKey = apiKey;
    this.baseUrl = config?.endpoint || 'https://api.githyper.com/v1';
    this.config = {
      model: 'githyper-v1',
      maxConcurrentTasks: 5,
      timeout: 30000,
      retryAttempts: 3,
      ...config,
    };
  }

  /**
   * Make authenticated API request
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        'X-GitHyper-Version': '1.0.0',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  /**
   * Get network status
   */
  async getNetworkStatus() {
    return this.request<{
      status: string;
      nodes: number;
      activeAgents: number;
      totalTasks: number;
    }>('/network/status');
  }

  /**
   * Get agent metrics
   */
  async getAgentMetrics(agentId: string) {
    return this.request<{
      tasksCompleted: number;
      successRate: number;
      avgExecutionTime: number;
      tokensUsed: number;
    }>(`/agents/${agentId}/metrics`);
  }

  /**
   * Submit task to network
   */
  async submitTask(task: {
    type: string;
    payload: Record<string, unknown>;
    priority?: 'low' | 'normal' | 'high';
  }) {
    return this.request<{
      taskId: string;
      status: string;
      estimatedTime: number;
    }>('/tasks', {
      method: 'POST',
      body: JSON.stringify(task),
    });
  }

  /**
   * Get task result
   */
  async getTaskResult(taskId: string) {
    return this.request<{
      taskId: string;
      status: string;
      result?: unknown;
      error?: string;
    }>(`/tasks/${taskId}`);
  }

  /**
   * Stream task execution
   */
  async *streamTask(taskId: string): AsyncGenerator<{
    type: string;
    data: unknown;
  }> {
    const response = await fetch(`${this.baseUrl}/tasks/${taskId}/stream`, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    const reader = response.body?.getReader();
    if (!reader) throw new Error('Stream not supported');

    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(Boolean);

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          yield JSON.parse(line.slice(6));
        }
      }
    }
  }

  /**
   * Get token balance
   */
  async getTokenBalance(address: string) {
    return this.request<{
      balance: string;
      staked: string;
      rewards: string;
    }>(`/tokens/balance/${address}`);
  }

  /**
   * Stake tokens
   */
  async stakeTokens(amount: string, duration: number) {
    return this.request<{
      txHash: string;
      stakedAmount: string;
      unlockTime: number;
    }>('/tokens/stake', {
      method: 'POST',
      body: JSON.stringify({ amount, duration }),
    });
  }
}
