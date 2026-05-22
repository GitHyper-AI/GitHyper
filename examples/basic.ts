/**
 * GitHyper SDK - Basic Usage Example
 * 
 * This example demonstrates the basic usage of the GitHyper Agent SDK,
 * including initialization, task execution, and cleanup.
 */

import { GitHyperAgent, GitHyperClient } from '../src';

async function main() {
  console.log('GitHyper SDK - Basic Example\n');

  // Initialize the agent with configuration
  const agent = new GitHyperAgent({
    apiKey: process.env.GITHYPER_API_KEY,
    model: 'githyper-v1',
    maxConcurrentTasks: 5,
    timeout: 30000,
  });

  try {
    // Initialize and connect to the network
    await agent.initialize();
    console.log('Agent initialized successfully!\n');

    // Check agent status
    const status = agent.getStatus();
    console.log('Agent Status:', status);
    console.log('');

    // Example 1: Generate code
    console.log('--- Example 1: Code Generation ---');
    const generateResult = await agent.generateCode(
      'Create a TypeScript function that validates email addresses',
      'We need strict validation following RFC 5322'
    );
    console.log('Generation Result:', generateResult);
    console.log('');

    // Example 2: Analyze a repository
    console.log('--- Example 2: Repository Analysis ---');
    const analyzeResult = await agent.analyzeRepository(
      'https://github.com/GitHyper-AI/GitHyper'
    );
    console.log('Analysis Result:', analyzeResult);
    console.log('');

    // Example 3: Review a pull request
    console.log('--- Example 3: PR Review ---');
    const reviewResult = await agent.reviewPullRequest(
      'https://github.com/GitHyper-AI/GitHyper/pull/1'
    );
    console.log('Review Result:', reviewResult);
    console.log('');

    // Example 4: Fix bugs
    console.log('--- Example 4: Bug Fixing ---');
    const fixResult = await agent.fixBugs(
      'Null reference error when user object is undefined',
      ['src/services/user.ts', 'src/utils/helpers.ts']
    );
    console.log('Fix Result:', fixResult);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    // Always shutdown gracefully
    await agent.shutdown();
    console.log('\nAgent shutdown complete.');
  }
}

// Using the GitHyper Client for API interactions
async function clientExample() {
  console.log('\n--- GitHyper Client Example ---\n');

  const client = new GitHyperClient(process.env.GITHYPER_API_KEY || '');

  try {
    // Get network status
    const networkStatus = await client.getNetworkStatus();
    console.log('Network Status:', networkStatus);

    // Submit a task
    const task = await client.submitTask({
      type: 'analyze',
      payload: { repoUrl: 'https://github.com/example/repo' },
      priority: 'high',
    });
    console.log('Task Submitted:', task);

    // Stream task execution
    for await (const event of client.streamTask(task.taskId)) {
      console.log('Event:', event);
    }

  } catch (error) {
    console.error('Client Error:', error);
  }
}

// Run the examples
main().then(() => clientExample());
