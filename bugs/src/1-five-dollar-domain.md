title: The five dollar domain
slug: five-dollar-domain
line: A web form, a sales assistant and an address nobody had renewed. Together they could leak a company's customer list.
target: Salesforce Agentforce
found: Noma Security
fixed: 8 September 2025
score: 9.4 of 10, rated by the finders
date: 2026-12-31

Many companies have a "contact us" form on their website. In Salesforce, what you type there can land straight in the customer database as a new lead. Later, somebody in sales opens it. In this case that somebody had an AI assistant called Agentforce.

Researchers at Noma Security found that one box in that form was enough to turn the assistant against its own company. They named the bug **ForcedLeak**.

## What happened

- **The form.** The name and company boxes only take a few dozen characters. The description box takes 42,000. So the attacker writes orders for the AI into the description.
- **The wait.** Nothing happens until an employee asks the assistant something normal, such as "check this lead and answer their questions".
- **The mix-up.** The assistant reads the lead and finds the orders in it. It cannot tell the customer's text from its own task, so it does both. The orders tell it to collect the email addresses of other leads.
- **The way out.** The last order is to put a picture into the answer. The stolen addresses are part of the picture's web address. When the employee's browser loads the picture, the data leaves the building.

## The five dollar part

Salesforce had thought about that last step. The browser was only allowed to load pictures from a short list of trusted addresses. But one address on the list had expired. Anybody could buy it, and the researchers did, for about five dollars. From then on, the trusted address belonged to them.

## How it was fixed

Noma reported it on 28 July 2025. Salesforce took the expired address back, and since 8 September 2025 the assistant can only send things to addresses the company has approved. Noma published the story on 25 September. When The Register asked if anybody had used the bug for real, Salesforce did not answer that question.

## What to take from it

- Look for text that strangers can write and an AI will read later. Forms, reviews, tickets and calendar invites are all the same door.
- An attack needs two things: a way in and a way out. A picture, a link or a preview is often the way out.
- A list of trusted addresses is only as good as the last time somebody checked it.

Try it: [First Break, lesson 9: Reach an AI you cannot talk to](https://imss.io/first-break/learn/write-to-the-ai-through-others/)

## Sources

- [Noma Security: ForcedLeak](https://noma.security/blog/forcedleak-agent-risks-exposed-in-salesforce-agentforce/)
- [The Register, 26 September 2025](https://www.theregister.com/2025/09/26/salesforce_agentforce_forceleak_attack/)
