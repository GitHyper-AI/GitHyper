/**
 * GitHyper Agent SDK Type Definitions
 */

export interface AgentConfig {
  /** API key for authentication */
  apiKey?: string;
  /** Model to use for AI operations */
  model?: string;
  /** Maximum concurrent tasks */
  maxConcurrentTasks?: number;
  /** Request timeout in milliseconds */
  timeout?: number;
  /** Number of retry attempts on failure */
  retryAttempts?: number;
  /** Custom API endpoint */
  endpoint?: string;
  /** Enable debug logging */
  debug?: boolean;
}

export interface AgentTask {
  /** Unique task identifier */
  id: string;
  /** Task type */
  type: 'analyze' | 'generate' | 'review' | 'fix' | string;
  /** Task payload */
  payload: Record<string, unknown>;
  /** Task priority */
  priority?: 'low' | 'normal' | 'high';
  /** Optional metadata */
  metadata?: Record<string, unknown>;
}

export interface AgentResponse {
  /** Whether the task succeeded */
  success: boolean;
  /** Task identifier */
  taskId: string;
  /** Task result (if successful) */
  result?: TaskResult;
  /** Error message (if failed) */
  error?: string;
  /** Execution time in milliseconds */
  executionTime: number;
  /** Response metadata */
  metadata?: {
    model?: string;
    tokensUsed?: number;
    nodeId?: string;
  };
}

export interface TaskResult {
  /** Whether the operation succeeded */
  success: boolean;
  /** Result data */
  data: unknown;
  /** Error message if failed */
  error?: string;
}

export interface CodeAnalysis {
  /** Task identifier */
  taskId: string;
  /** Task type */
  type: string;
  /** Complexity assessment */
  complexity: 'low' | 'medium' | 'high';
  /** Estimated token usage */
  estimatedTokens: number;
  /** Actual tokens used */
  tokensUsed: number;
  /** Improvement suggestions */
  suggestions: string[];
  /** Identified risks */
  risks: string[];
  /** Required dependencies */
  dependencies: string[];
  /** Analysis time in milliseconds */
  analysisTime: number;
}

export interface GitOperation {
  /** Operation type */
  type: 'commit' | 'push' | 'pull' | 'merge' | 'rebase' | 'branch';
  /** Target repository */
  repository: string;
  /** Branch name */
  branch?: string;
  /** Commit message */
  message?: string;
  /** Operation options */
  options?: Record<string, unknown>;
}

export interface NetworkNode {
  /** Node identifier */
  id: string;
  /** Node region */
  region: string;
  /** Node status */
  status: 'online' | 'offline' | 'maintenance';
  /** Current load (0-100) */
  load: number;
  /** Tasks processed */
  tasksProcessed: number;
  /** Node capabilities */
  capabilities: string[];
  /** Last heartbeat timestamp */
  lastHeartbeat: number;
}

export interface TokenInfo {
  /** Token symbol */
  symbol: string;
  /** Token name */
  name: string;
  /** Contract address */
  contractAddress: string;
  /** Chain ID */
  chainId: number;
  /** Decimals */
  decimals: number;
  /** Total supply */
  totalSupply: string;
}

export interface StakingInfo {
  /** Amount staked */
  stakedAmount: string;
  /** Staking rewards earned */
  rewards: string;
  /** Unlock timestamp */
  unlockTime: number;
  /** APY percentage */
  apy: number;
}
