# Review scoring

Start at 10 and subtract for each finding. The lowest score is 0.

| Severity      | Points | Meaning                                                       |
| ------------- | ------ | ------------------------------------------------------------- |
| 🔴 Bug        | −3     | Broken behavior, or an acceptance criterion not met           |
| 🟠 Should fix | −1.5   | Works, but will mislead, break easily or violate a convention |
| 🟡 Minor      | −0.5   | A small improvement with a clear benefit                      |

**9 or more passes.**

- Points are lost only through a finding, and every finding cites a file and line and says how to fix it.
- One cause is one finding, however many lines it touches.
- A choice you would merely have made differently is a note, not a finding.
- An empty list of findings is a good result. Report what is there.

**On a re-review**, mark each of your earlier findings fixed, not fixed or withdrawn, then review the new changes. Score what remains. Raise something you missed earlier only if it is 🔴 or 🟠.

## Report format

```
Score: <n>/10 — PASS | FAIL

Findings
- 🟠 path/to/file.tsx:42 — the problem. Fix: what to do.

Notes (no points)
- …
```
