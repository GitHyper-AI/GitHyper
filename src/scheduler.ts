import { AgentConfig, AgentTask, TaskResult } from './types';

interface QueuedTask extends AgentTask {
  priority: 'low' | 'normal' | 'high';
  analysis?: unknown;
  addedAt: number;
}

/**
 * Task Scheduler - Manages task queue and execution
 */
export class TaskScheduler {
  private config: AgentConfig;
  private queue: QueuedTask[] = [];
  private processing: Map<string, QueuedTask> = new Map();
  private connected: boolean = false;
  private networkNodes: string[] = [];

  constructor(config: AgentConfig) {
    this.config = config;
  }

  /**
   * Connect to GitHyper network
   */
  async connect(): Promise<void> {
    // Simulate network connection
    await this.delay(100);
    this.connected = true;
    this.networkNodes = [
      'node-us-east-1',
      'node-eu-west-1',
      'node-ap-south-1',
      'node-us-west-2',
    ];
    console.log(`[Scheduler] Connected to ${this.networkNodes.length} nodes`);
  }

  /**
   * Disconnect from network
   */
  async disconnect(): Promise<void> {
    this.connected = false;
    this.networkNodes = [];
    console.log('[Scheduler] Disconnected from network');
  }

  /**
   * Schedule a task for execution
   */
  async schedule(task: QueuedTask): Promise<TaskResult> {
    if (!this.connected) {
      throw new Error('Not connected to network');
    }

    // Add to queue with priority
    this.addToQueue(task);

    // Process the task
    return this.processTask(task);
  }

  /**
   * Add task to priority queue
   */
  private addToQueue(task: QueuedTask): void {
    task.addedAt = Date.now();
    
    const priorityOrder = { high: 0, normal: 1, low: 2 };
    const insertIndex = this.queue.findIndex(
      (t) => priorityOrder[t.priority] > priorityOrder[task.priority]
    );

    if (insertIndex === -1) {
      this.queue.push(task);
    } else {
      this.queue.splice(insertIndex, 0, task);
    }
  }

  /**
   * Process a task
   */
  private async processTask(task: QueuedTask): Promise<TaskResult> {
    // Check concurrent task limit
    while (this.processing.size >= this.config.maxConcurrentTasks!) {
      await this.delay(100);
    }

    this.processing.set(task.id, task);

    try {
      // Select optimal node
      const node = this.selectNode();
      console.log(`[Scheduler] Processing task ${task.id} on ${node}`);

      // Execute task with retry logic
      const result = await this.executeWithRetry(task, node);

      return result;
    } finally {
      this.processing.delete(task.id);
      this.queue = this.queue.filter((t) => t.id !== task.id);
    }
  }

  /**
   * Execute task with retry logic
   */
  private async executeWithRetry(
    task: QueuedTask,
    node: string
  ): Promise<TaskResult> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= this.config.retryAttempts!; attempt++) {
      try {
        return await this.execute(task, node);
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        console.log(`[Scheduler] Attempt ${attempt} failed: ${lastError.message}`);
        
        if (attempt < this.config.retryAttempts!) {
          await this.delay(1000 * attempt); // Exponential backoff
        }
      }
    }

    return {
      success: false,
      data: null,
      error: lastError?.message || 'Max retries exceeded',
    };
  }

  /**
   * Execute task on node
   */
  private async execute(task: QueuedTask, node: string): Promise<TaskResult> {
    // Simulate execution time based on task type
    const executionTimes: Record<string, number> = {
      analyze: 2000,
      generate: 1500,
      review: 1000,
      fix: 1800,
    };

    const baseTime = executionTimes[task.type] || 1000;
    const variance = Math.random() * 500;
    
    await this.delay(baseTime + variance);

    // Simulate results based on task type
    return this.generateResult(task);
  }

  /**
   * Generate simulated result for task
   */
  private generateResult(task: QueuedTask): TaskResult {
    const results: Record<string, () => TaskResult> = {
      analyze: () => ({
        success: true,
        data: {
          summary: 'Repository analysis complete',
          files: 42,
          issues: 3,
          suggestions: 7,
          codeQuality: 87,
        },
      }),
      generate: () => ({
        success: true,
        data: {
          code: '// Generated code\nexport function example() {\n  return "Hello, GitHyper!";\n}',
          language: 'typescript',
          tokens: 150,
        },
      }),
      review: () => ({
        success: true,
        data: {
          approved: true,
          comments: [
            { line: 15, message: 'Consider adding error handling' },
            { line: 28, message: 'Nice refactoring!' },
          ],
          summary: 'PR looks good with minor suggestions',
        },
      }),
      fix: () => ({
        success: true,
        data: {
          fixed: true,
          filesModified: 2,
          description: 'Fixed null reference error in user service',
          diff: '- const user = users[0];\n+ const user = users[0] ?? defaultUser;',
        },
      }),
    };

    return results[task.type]?.() || { success: true, data: null };
  }

  /**
   * Select optimal node for task execution
   */
  private selectNode(): string {
    // Simple round-robin selection
    const index = Math.floor(Math.random() * this.networkNodes.length);
    return this.networkNodes[index];
  }

  /**
   * Get queue status
   */
  getStatus(): {
    queueLength: number;
    processing: number;
    connected: boolean;
    nodes: number;
  } {
    return {
      queueLength: this.queue.length,
      processing: this.processing.size,
      connected: this.connected,
      nodes: this.networkNodes.length,
    };
  }

  /**
   * Utility delay function
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
