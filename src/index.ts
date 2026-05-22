/**
 * GitHyper Agent SDK
 * AI-powered Git operations and code analysis
 */

export { GitHyperAgent } from './agent';
export { GitHyperClient } from './client';
export { CodeAnalyzer } from './analyzer';
export { TaskScheduler } from './scheduler';

// Types
export type {
  AgentConfig,
  AgentTask,
  AgentResponse,
  CodeAnalysis,
  GitOperation,
  NetworkNode,
  TaskResult,
} from './types';

// Constants
export const VERSION = '1.0.0';
export const NETWORK_ID = 'githyper-mainnet';
export const CONTRACT_ADDRESS = '0x02f032c5F52E691B98217255eD95bd7AE9122b07';
