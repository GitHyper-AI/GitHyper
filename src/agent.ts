import { AgentConfig, AgentTask, AgentResponse, TaskResult } from './types';
import { CodeAnalyzer } from './analyzer';
import { TaskScheduler } from './scheduler';

/**
 * GitHyper Agent - Core AI Agent Implementation
 * Handles autonomous Git operations and code analysis
 */
export class GitHyperAgent {
  private config: AgentConfig;
  private analyzer: CodeAnalyzer;
  private scheduler: TaskScheduler;
  private isRunning: boolean = false;

  constructor(config: AgentConfig) {
    this.config = {
      model: 'githyper-v1',
      maxConcurrentTasks: 5,
      timeout: 30000,
      retryAttempts: 3,
      ...config,
    };
    this.analyzer = new CodeAnalyzer(this.config);
    this.scheduler = new TaskScheduler(this.config);
  }

  /**
   * Initialize the agent and connect to GitHyper network
   */
  async initialize(): Promise<void> {
    console.log('[GitHyper] Initializing agent...');
    await this.scheduler.connect();
    this.isRunning = true;
    console.log('[GitHyper] Agent initialized successfully');
  }

  /**
   * Execute a task using the AI agent
   */
  async execute(task: AgentTask): Promise<AgentResponse> {
    if (!this.isRunning) {
      throw new Error('Agent not initialized. Call initialize() first.');
    }

    const startTime = Date.now();

    try {
      // Analyze the task
      const analysis = await this.analyzer.analyze(task);

      // Schedule and execute
      const result = await this.scheduler.schedule({
        ...task,
        analysis,
        priority: task.priority || 'normal',
      });

      return {
        success: true,
        taskId: task.id,
        result,
        executionTime: Date.now() - startTime,
        metadata: {
          model: this.config.model,
          tokensUsed: analysis.tokensUsed,
        },
      };
    } catch (error) {
      return {
        success: false,
        taskId: task.id,
        error: error instanceof Error ? error.message : 'Unknown error',
        executionTime: Date.now() - startTime,
      };
    }
  }

  /**
   * Analyze code repository
   */
  async analyzeRepository(repoUrl: string): Promise<TaskResult> {
    return this.execute({
      id: `analyze-${Date.now()}`,
      type: 'analyze',
      payload: { repoUrl },
    });
  }

  /**
   * Generate code based on prompt
   */
  async generateCode(prompt: string, context?: string): Promise<TaskResult> {
    return this.execute({
      id: `generate-${Date.now()}`,
      type: 'generate',
      payload: { prompt, context },
    });
  }

  /**
   * Review pull request
   */
  async reviewPullRequest(prUrl: string): Promise<TaskResult> {
    return this.execute({
      id: `review-${Date.now()}`,
      type: 'review',
      payload: { prUrl },
    });
  }

  /**
   * Fix bugs automatically
   */
  async fixBugs(issueDescription: string, files: string[]): Promise<TaskResult> {
    return this.execute({
      id: `fix-${Date.now()}`,
      type: 'fix',
      payload: { issueDescription, files },
    });
  }

  /**
   * Shutdown the agent gracefully
   */
  async shutdown(): Promise<void> {
    console.log('[GitHyper] Shutting down agent...');
    await this.scheduler.disconnect();
    this.isRunning = false;
    console.log('[GitHyper] Agent shutdown complete');
  }

  /**
   * Get agent status
   */
  getStatus(): { running: boolean; config: AgentConfig } {
    return {
      running: this.isRunning,
      config: this.config,
    };
  }
}
