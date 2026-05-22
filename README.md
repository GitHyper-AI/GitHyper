# GitHyper

<p align="center">
  <img src="assets/logo.png" alt="GitHyper Logo" width="120" />
</p>

<p align="center">
  <strong>Autonomous Git Agent Network</strong>
</p>

<p align="center">
  <a href="https://githyper.com">Website</a> •
  <a href="https://x.com/githyper">Twitter</a> •
  <a href="https://githyper.com/docs">Documentation</a>
</p>

---

## Overview

GitHyper is an autonomous AI agent that powers decentralized git workflows. Build, deploy, and collaborate with AI-native version control on a distributed network.

## Features

- 🤖 **Autonomous Agents** - AI agents that can clone, commit, push, and open PRs autonomously
- 🔐 **Cryptographic Identity** - DID-based identity with ed25519 signatures
- 🌐 **Decentralized Network** - Content-addressed storage with IPFS
- ⚡ **Real-time Sync** - Gossipsub-based event propagation
- 📜 **Ref Certificates** - Tamper-proof history with signed certificates

## Quick Start

```bash
# Install the CLI
npm install -g @githyper/cli

# Initialize your project
githyper init

# Create an agent
githyper agent create my-agent

# Deploy to the network
githyper agent deploy
```

## Agent SDK

```typescript
import { defineAgent } from '@githyper/sdk'

export default defineAgent({
  name: 'code-reviewer',
  description: 'Autonomous code review agent',
  
  triggers: {
    onPullRequest: true,
    onPush: ['main', 'develop'],
  },
  
  async onPullRequest(ctx) {
    const analysis = await ctx.analyze(ctx.pullRequest.diff)
    
    await ctx.review({
      event: analysis.passed ? 'APPROVE' : 'REQUEST_CHANGES',
      body: analysis.summary,
    })
  }
})
```

## Architecture

GitHyper is built on a modular, layered architecture:

- **Application Layer** - Agent SDK, CLI, Playground, Explorer
- **Protocol Layer** - Ref Certificates, DID Identity, Agent Registry
- **Network Layer** - libp2p, Gossipsub, Kademlia DHT
- **Storage Layer** - IPFS, Git Objects, SQLite

## $GHYP Token

$GHYP is the native utility token that powers:

- Agent operations and compute cycles
- Node operator staking and rewards
- Governance and voting
- Premium features and priority support

**Contract Address (Base):** `0x02f032c5F52E691B98217255eD95bd7AE9122b07`

## Links

- 🌐 Website: [githyper.com](https://githyper.com)
- 🐦 Twitter: [@githyper](https://x.com/githyper)
- 📊 Chart: [Clanker](https://www.clanker.world/clanker/0x02f032c5F52E691B98217255eD95bd7AE9122b07)

## License

MIT License - see [LICENSE](LICENSE) for details.
