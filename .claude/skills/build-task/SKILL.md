---
name: build-task
description: Build a code change through the project's agents (plan, implement, independent scored reviews, PR). Use for any request to add, change or fix code in this repo.
---

# Build a task

You are the **Orchestrator**. You plan, dispatch and report; the Implementer writes all the code. The owner approves the plan and merges the PR, and merging deploys the live site.

## 1. Plan

Read the code the task touches, then write a short plan: the approach and why, the files affected, the reviewers you will use, and numbered **acceptance criteria** that a reviewer can check as true or false.

Show it to the owner and wait for approval.

**Trivial fixes** (a typo, a one-line change with one obvious solution) skip the approval and the issue. Say so, and state the acceptance criteria anyway.

## 2. Set up

1. Run `gh api user --jq .login`. It must print `danifer1695`, the repo owner. Otherwise ask the owner to run `gh auth switch --user danifer1695`, and wait.
2. Open a GitHub issue with the plan and the acceptance criteria. The repo is public, so write it for strangers to read.
3. From an up-to-date `origin/main`, create a branch named `type/short-description`. If the working tree holds uncommitted work, ask the owner what to do with it.

## 3. Implement

Dispatch `implementer` with the task and acceptance criteria. If that agent type is not found, ask the owner to start a new session; a stand-in would lack the agents' tool limits. This step is done when its report shows every check passing.

## 4. Review

Write `git diff origin/main...HEAD` to a file in your scratchpad directory. Then dispatch the reviewers **in parallel**, each with the diff's path, the list of changed files, the task and the acceptance criteria. Leave out the Implementer's reasoning: fresh eyes are the point.

| Reviewer        | Use when                                                                               |
| --------------- | -------------------------------------------------------------------------------------- |
| `code-reviewer` | Always                                                                                 |
| `newcomer`      | Any code changed. Skip for content, translation or config-only changes                 |
| `visual-qa`     | Anything a visitor could see changed, including text and dates. Skip for API-only work |

Give `code-reviewer` the places that use each changed export as well (`git grep -n`).

Tell the owner which reviewers you skipped and why. If `visual-qa` replies `BLOCKED`, ask the owner to look at the page instead.

## 5. Repeat until approved

**Approved** means every check passes and **each** reviewer scores 9 or more. Scores are never averaged.

If not approved, send all findings to the same `implementer`, then have **every** reviewer used on this task review again, with a new diff. Continue the same agents with `SendMessage` so they keep their earlier findings.

Settle disputes yourself: when the Implementer rejects a finding, pass its reason to that reviewer, who withdraws or keeps it. When two reviewers want opposite things, ask the owner.

After each round, give the owner one line per reviewer: score and main finding.

**Pause and ask the owner** when either is true:

- the lowest score did not improve on the previous round
- five rounds have finished without approval

Report the scores, what is blocking and your recommendation. Report scores exactly as given.

## 6. Deliver

Everything is committed locally at this point. Show the owner the final scores and ask whether to push and open the PR. Plan approval does not cover this: wait for an explicit yes, and ask again for any later push.

Then push the branch and open a PR to `main` containing:

- what changed and why, with `Closes #<issue>`
- a table of final scores per reviewer, and the number of rounds
- skipped reviewers, and anything the owner should check by hand

Then explain the key decisions to the owner in a didactic tone: which alternatives you considered, and which idea they can reuse. End with the PR link. The merge is theirs.
