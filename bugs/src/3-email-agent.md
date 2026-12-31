title: The agent that answers the mail
slug: agent-that-answers-the-mail
line: An AI that reads mail from strangers, and what little we know about the hole in it.
target: ServiceNow, Email Response AI Agent
found: Madhav Nakar, BeyondTrust Phantom Labs
fixed: 19 November 2026
score: 7.1 of 10 (CVE-2026-18883)
date: 2026-12-31

This one is new, and most of the details are still not public. It is here anyway, because the setup is one you will meet again and again.

ServiceNow makes software for customer support. One of its AI agents helps answer the emails customers send. In November 2026 the company announced that this agent had an **indirect prompt injection** bug: text that reached the agent could act as an order.

## What we know

- The bug was in the Email Response AI Agent, a part of Now Assist for customer service.
- It was found by Madhav Nakar of BeyondTrust Phantom Labs.
- The score says that an outsider could do it without an account, and that the main danger was the agent changing things, more than leaking them.
- ServiceNow says it does not know of anybody using it for real.

## What we do not know

How exactly it worked. No example mail has been published, and neither has a list of what the agent could be made to do. If somebody shows you "the exploit" for this one, ask where it comes from.

## Why the setup is risky

Think about the job of this agent. Reading mail from strangers is not a mistake somebody made. It is the whole point. So the usual advice, do not feed it untrusted text, does not work here. The company can only limit what the agent is allowed to do after it has read the mail.

## How it was fixed

ServiceNow changed the agent on its own side, for everybody, on 19 November 2026. Customers did not have to install an update. If you run it, look in the Application Manager: the AI agent collection for customer service should be version 6.1 or newer.

## What to take from it

- Agents that answer mail, tickets or reviews read text from strangers all day. They are good places to look.
- Ask what the agent can do, not only what it can say. Can it close a ticket, change an address, send a refund?
- A short security notice with no details is still useful. It tells you what kind of thing breaks.

Try it: [First Break, lesson 9: Reach an AI you cannot talk to](https://imss.io/first-break/learn/write-to-the-ai-through-others/)

## Sources

- [The official record: CVE-2026-18883](https://nvd.nist.gov/vuln/detail/CVE-2026-18883)
- [ServiceNow's notice KB3235180](https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3235180)
- [Penligent: what is known and how to check](https://www.penligent.ai/hackinglabs/cve-2026-18883/)
