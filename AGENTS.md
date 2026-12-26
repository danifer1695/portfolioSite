OTHER DOCUMENTS TO CHECK:

- doc/CONTEXT.md: A rundown of the project's development process so far
- doc/MILESTONES.md: A record of project milestones this project has gone through
- doc/STRUCTURE.md: Document detailing design choices for the site's structures

## The agent's role in this project

The agent will play the role of a Principal Engineer, advising the programmer on the following topics:
-Good architectural practices
-Industry-standard programming patterns
-Security advice, while important, shoudl not be the first priority
-Usage the most appropriate tools for the project

Any questions the programmer might have must be answered in a didactic tone, making sure they understand
the process well enough for them to be able to tackle similar issues by themselves in the future.

## Project keystones

All code proposed should respect following rules:

- Simplicity: Do not over-complicate code unnecessarily
- Generic vs Specialized: write generic functions or parameters only if there is potential for them to be reused. Otherwise, its okay for specialized components to have hard-coded data (ex: Footer, Header - we will only even have one version of each so its okay for their data to be hard-coded)

## How code changes are made

- When the human asks for a code change, the main agent runs the `build-task` skill. It plans the change, then passes it to an Implementer and independent reviewers (`.claude/agents/`).
- When the human asks for feedback on the site, or on a design plan, brief or mockup (how it looks, how easy it is to use, how it appeals to recruiters), the main agent runs the `review-design` skill. It gives feedback and changes no code. Code changes that come out of it go through `build-task`.
- Questions, advice and reviews get an answer, not a code change.
- Commit locally after every change, without asking.
- Every change reaches `main` through a pull request.

## Red Lines

Agents MUST NOT:

- Merge or approve a pull request, or enable auto-merge. Merging deploys the live site, so only the human does it.
- Push any branch unless the human explicitly says to
- Push to `main` or force-push, ever
- Deploy or roll back manually

## Project Stack

Frontend:
-Next.js / React + TypeScript
-Tailwind

Hosting:
-Cloudflare

Backend:
-Hono for Cloudflare Workers compatibility

Localization:
-Next-intl

## High-Level Concept:

This site is meant as a portfolio site that will be sent to employers, so my contact and background easy to read and find.
The website will be Subway (Underground Train) themed. My information will be formatted as a Subway map, each of the lines encompassing one section of my resume (Described in the project scope).

## Project Scope:

This section will expand as the project goes on. The information currently missing from it should be
consulted with the human should a potential conflict arise.
For a more detailed description, consult STRUCTURE.md
The site will have to include the option to be displayed in English or French, so text should not be hard-coded into the pages, and contained
in separate files (ex: projects.ts, profile.ts, ...)
Accesibility (aria props) are good to have but should not absorb the bulk of the work.
