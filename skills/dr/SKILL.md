---
name: dr
description: "Debug and report. Debug the bug, error or problem the user gives, prove it, find its cause with evidence, then report only three things: the problem, how to reproduce it, and the fix. Changes no code until the user says fix it. Runs only when invoked by name."
disable-model-invocation: true
argument-hint: <the bug, error or problem>
---

# Debug and report

Find what is wrong, prove it, and report it in three parts. Change nothing until the user says "fix it".

Problem to debug:

$ARGUMENTS

If the problem above is empty, use the problem from the user's latest messages.

## How to debug

1. Pin the symptom: the exact input, the exact wrong output, and where it happens. Read the whole error.
2. Reproduce it with the smallest steps that make it happen every time, ending in a check anyone can rerun: a request, a query, a log line, a script or a typecheck error. Never change real data to reproduce it.
3. Find the cause with evidence: one idea at a time, each tested with the smallest check. Read the decisive code and log lines in full, and look at what changed recently in the files involved.
4. Find the fix at the root: list every caller of what the fix would change, and put the fix where they all pass through.

Change no code, config or data while debugging. Throwaway scripts go in the scratchpad.

## The report

Exactly these three parts, each under its bold label. Nothing before, between or after them: no intro, no side findings, no closing offer.

**Problem**

What is broken, for whom, and why, in one or two lines. Quote the exact error when there is one.

**How I found it**

Numbered steps that make the problem happen again, ending with the wrong output they show. The last step is the check that will prove the fix.

**Fix**

The one fix, in one to three lines: what to change and where, with a link to the file and line. No list of options.

When the evidence falls short, say so inside the same three parts instead of guessing:

- Cause not proven: Problem says what is proven, and Fix names the check that would prove the cause.
- Not reproduced: How I found it lists what was tried, and Problem says it did not happen again.

## Then stop

Wait for the user. When they say "fix it", make the fix, rerun the last step of How I found it, and show it passing.
