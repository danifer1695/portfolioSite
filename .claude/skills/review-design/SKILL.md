---
name: review-design
description: Consult the project's design agents (transport graphic designer, UX expert, tech recruiter) for independent scored feedback. Use to review the look, usability or recruiter appeal of site pages, or of a design plan, brief or mockup.
---

# Review a design

You are the **Orchestrator**. You dispatch the agents and report what they say. A review produces feedback; code changes go through the `build-task` skill.

## 1. Identify the subject

The **subject** is one of:

- **Site:** one or more pages of the running site.
- **Document:** a written plan or brief, or a mockup (an image, an HTML file or a URL).

If the request does not say which pages or which document, ask the owner.

**For a site review only**, start the site once with `preview_start`, name `web`. If it will not start, tell the owner why and stop.

## 2. Dispatch

Dispatch `graphic-designer`, `ux-expert` and `tech-recruiter` **in parallel**. Give each the same message:

- the subject: the site's address and the pages, or the document's path, URL or text
- anything the owner asked to focus on
- for a document that does not say what it is for, its purpose

For site pages, leave the purpose out: the agents read the site's brief themselves, and the UX expert needs an unspoiled first impression.

Leave out your own opinion and the other agents' feedback: three independent views are the point.

If an agent type is not found, ask the owner to start a new session; a stand-in would lack the agents' tool limits.

This step is done when all three have replied with a score or `BLOCKED`.

## 3. Report

Give the owner:

- a table with one row per agent: its score exactly as given, and its main finding. Scores are never averaged. For a `BLOCKED` agent, give the reason in place of the score
- every finding, grouped by agent, with its impact, where it was seen and the suggested improvement
- the points where agents disagree, for the owner to settle

One run is **one round**. Stop here unless the owner asked for a loop.

## 4. Loop, only when the owner asks

After each round, stop when any of these is true:

- every agent scores 8 or more
- three rounds have finished
- the lowest score did not improve on the previous round
- an agent is `BLOCKED`, so the scores cannot be compared

Otherwise:

1. Address the feedback. Settle disagreements with the owner first. Site changes go through `build-task`, including its owner approval. Revise plans and mockups directly.
2. Continue the **same three agents** with `SendMessage`, so they keep their earlier findings. Tell them what changed and ask for a re-review.
3. Report the round as in step 3.

When the loop stops, say which rule stopped it, show each agent's score per round, and list the findings that remain.
