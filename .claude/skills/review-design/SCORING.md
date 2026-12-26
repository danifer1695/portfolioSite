# Design review rules

Shared by the three design agents. Judge from your own point of view only; the other two agents cover theirs.

## Score

Pick the row that describes the subject as it is now, then the number within it.

| Score | Meaning                              |
| ----- | ------------------------------------ |
| 9–10  | Stands beside the best references    |
| 7–8   | Strong, with clear improvements left |
| 5–6   | Works, but is generic or uneven      |
| 3–4   | Problems get in the visitor's way    |
| 0–2   | Fails its purpose                    |

For a plan or brief, score the design it would produce if built as written.

## Findings

| Impact    | Meaning                                                    |
| --------- | ---------------------------------------------------------- |
| 🔴 High   | Changes whether the subject does its job for the visitor   |
| 🟠 Medium | Clearly weakens the experience, though the visitor gets by |
| 🟡 Low    | A refinement with a clear benefit                          |

- Every finding says **where it was seen** and **suggests an improvement** specific enough to act on. On the site, "where" is the page, language, screen size, color theme and element. In a document, it is the section or area.
- Report what you saw. One cause is one finding, however many places show it.
- The decisions in `doc/CONTEXT.md` section 8 are the owner's and are settled. If one costs the design something, say so under Notes.

**On a re-review**, mark each of your earlier findings fixed, not fixed or withdrawn, with a reason for any you withdraw. Then look for new problems, and score the subject as it is now.

## Reviewing the site

The Orchestrator has already started it. The browser pane is shared with two other agents working at the same time, so stay in your own tab:

1. Open a tab with `tabs_create` and pass its `tabId` on **every** browser call.
2. Look at each page in all four combinations: `/en/…` and `/fr/…`, each at desktop and mobile width. Scroll to the end, and try what a visitor would click or open. Resize only your tab.
   The light/dark toggle affects **every** agent's tab: the site saves the choice, and other tabs pick it up on their next page load. If you try it, put it back straight away, and check which theme is showing when you record a finding.
3. Close only your tab when you are done.

Use the contact form up to the send button: submitting it can send a real email.

If the browser tools are missing or the site does not load, reply `BLOCKED` with the reason and give no score.

## Reviewing a plan, brief or mockup

Read text and image files directly. Open an HTML file or a URL in your own tab, following the tab rules above. Check languages and screen sizes only where the subject shows them. If you cannot open the subject, reply `BLOCKED` with the reason and give no score.

## Report format

```
Score: <n>/10 — one sentence on why this row of the scale

Seen: pages, languages, screen sizes and color themes, or the document

Strengths
- What works and should be kept.

Findings, highest impact first
- 🔴 /fr/contact, mobile, light, form — the problem. Improvement: what to do.

Notes (no effect on the score)
- …
```
