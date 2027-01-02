<div align="center">

<img src="assets/header.svg" width="100%" alt="Harness OS by Webverse Arena. Agents do the work. You keep the decisions. Wild threads of light run into the Webverse Arena mark and leave as one calm line.">

<h1>Harness OS: a workspace for AI coding agents</h1>

Bring Claude Code, Codex, Antigravity or a local model. Keep one project record.<br>Approve every action before it is sent, published or paid.

[Why](#why-harness-os) · [How it works](#how-it-works) · [Status](#status) · [Roadmap](ROADMAP.md) · [Contribute](CONTRIBUTING.md) · [License](#license-and-name)

</div>

> [!IMPORTANT]
> Harness OS is being designed. There is nothing to install yet, and the code is not in this repository yet. This page says what it is meant to do, and [Status](#status) says what exists today. See it with pictures on the [Harness OS page](https://razepriv.github.io/Harness-OS-by-Webverse-Arena/).

## Why Harness OS

AI agents can write code, designs and campaigns. The project itself still lives in one person's head: what was agreed, what was tried, what was spent and what was never checked. Change the agent and you explain everything again. Give it more access and you hope for the best.

Harness OS keeps that knowledge in one project record and treats every agent as a replaceable worker.

| When this happens | Harness OS is designed to |
| --- | --- |
| An agent stops halfway | Continue with another one from the last checkpoint, without a new briefing |
| An agent wants to send, publish, deploy or pay | Hold the action until you approve that exact version |
| A service does not answer | Show the action as uncertain and look it up before trying again |
| Someone says it is done | Keep "built", "checked" and "accepted" apart |
| The budget runs out | Stop, and never switch to another account to get around a limit |

## How it works

<img src="assets/how-it-works.svg" width="100%" alt="How Harness OS works: you give a goal to the project record, an agent in a sandbox gets one job, checks return proof to the record. When the agent asks to act, the action waits for your approval, then the broker does it once and the receipt returns to the record.">

1. **You set the goal, the scope and the spending limit.**
2. **An agent gets one job** in its own copy of the files. The plan covers Claude Code, Codex, Antigravity and local models. You sign in to each one yourself, in its own program.
3. **Its result counts as unverified** until the checks have run.
4. **An agent cannot act on the outside world.** It can only ask. A separate part of the system carries out what you approved, once, and stores the receipt.

This is a draft and may change until the architecture is signed off.

## What it is meant to cover

Research · requirements · architecture · design · development · testing and release · content · social media · SEO · video · growth · operations.

You can start with any one of them. A single bug fix does not need a market study.

## Status

As of 31 December 2026:

| Part | State |
| --- | --- |
| Study of existing public projects | 122 of 284 read at source level by an AI agent and checked by a second one. One of them has to be read again |
| Payment and refund ledger | First slice built. Its 20 automated tests pass with a simulated payment provider. It has no database yet and has never handled real money |
| Isolated container for third-party agents | Built. It could not reach the internet in our checks. No agent has worked in it yet |
| Architecture | First draft |
| User interface | 2 January 2027: a working prototype in the browser, on sample data, in testing. No agent is connected to it yet, and it is not in this repository |
| Something you can install | Not yet |

None of this work is published yet. For now this repository holds only these pages.

We report what was tested and how. "Works with a simulated provider" is never written as "works".

## Questions

**Is Harness OS an AI agent?**
No. It is the workspace around agents. It uses agents you already have.

**Will I need my own accounts?**
Yes. You bring your own sign-in for each agent. Harness OS will not resell access or share accounts.

**Can it run with local models only?**
That is planned: a project marked local-only is meant to make no outside connection. It is not built yet.

**Is it open source?**
No, it is source-available. You may read, use, change and share what is published here, but not to provide a competing product. So far that is only these pages. See below.

## Contribute

Ideas, corrections and comments on the design are welcome now, and code once the core is in place. Start with [CONTRIBUTING.md](CONTRIBUTING.md). People who helped are listed in [CONTRIBUTORS.md](CONTRIBUTORS.md).

Found a security problem? Please do not open a public issue. See [SECURITY.md](SECURITY.md).

## License and name

- **These pages, and the code once it is here:** [PolyForm Shield 1.0.0](LICENSE.md). Free to use, also at work, free to change and free to pass on. Keep the license and its `Required Notice:` line with every copy. You may not use it to provide a product that competes with ours, not even a free one.
- **Name, logo and the pictures in `docs/assets`:** not part of that license. See [TRADEMARKS.md](TRADEMARKS.md).

Harness OS is made by Webverse Arena. It is not affiliated with Harness Inc., Anthropic, OpenAI or Google. Product names belong to their owners.
