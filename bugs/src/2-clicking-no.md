title: Clicking no did not help
slug: clicking-no
line: The code editor asked if the change was okay. By then, the change had already run.
target: Cursor, an AI code editor
found: Aim Labs
fixed: July 2025, version 1.3
score: 8.6 of 10 (CVE-2025-54135)
date: 2026-12-31

Cursor is a code editor with an AI agent inside. You can connect it to other tools, for example to Slack, so the agent can read your messages and help you with them. Researchers at Aim Labs showed how one message in a public Slack channel could run a command on a developer's computer. They named the bug **CurXecute**.

## What happened

- **The message.** The attacker posts a message in a public channel. It is written for the AI, not for people.
- **The normal question.** The developer asks the agent to summarise their Slack messages. The agent reads all of them, also that one.
- **The settings file.** Cursor keeps the list of connected tools in a small file. The message talks the agent into "improving" that file by adding a new tool. A tool in that file is really just a command that gets started.
- **The start.** Cursor started every new tool in the file the moment it was written.

## Why clicking no did not help

The agent did show the change and ask for approval. But the suggested change was already saved on the disk while the question was on the screen. Cursor saw the new entry and started it. You could click "reject" a second later, and the command had already run.

This is the part worth remembering. There was a human in the loop, and the human was asked too late.

## How it was fixed

Aim Labs reported it on 7 July 2025, and the fix was in Cursor's code a day later. It came out with version 1.3 at the end of that month. The official vulnerability record names 1.3.9 as the fixed version, so anything newer than that is fine.

## What to take from it

- When a product asks "are you sure?", check what has already happened while it asks.
- Look for files that an agent can write and that something else runs. Settings files are the classic ones.
- Every tool you connect to an agent is one more place where strangers can talk to it.

Try it: [First Break, lesson 10: Change what it does, not what it says](https://imss.io/first-break/learn/change-what-it-does/)

## Sources

- [Aim Labs write-up, now on the Cato Networks site](https://www.catonetworks.com/blog/curxecute-rce/)
- [The official record: CVE-2025-54135](https://nvd.nist.gov/vuln/detail/CVE-2025-54135)
- [CyberScoop on the timeline](https://cyberscoop.com/cursor-ai-prompt-injection-attack-remote-code-privileges-aimlabs/)
