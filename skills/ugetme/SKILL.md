---
name: ugetme
description: Show the user in the chat what you understood from their prompts, what you would add or change in their ask if anything, and a short plan of what you will do, then ask with AskUserQuestion only whether that is correct or false, and do no work until they confirm it. Run it before every big task, meaning one where a misread costs real rework, and whenever the user types /ugetme. Skip it for small obvious tasks.
argument-hint: <the task>
---

# ugetme

The user wants proof that you understood them, and your honest view of their ask, before any real work starts.

Task:

$ARGUMENTS

If the task above is empty, use the user's prompts for the current task instead: every message since the task started, with each later correction replacing what it corrects.

## What to reply

Write the reply from the prompts, the rules, memory and earlier messages, plus a quick look at what already exists on the topic when that could change the answer. Do none of the task's real work first.

The reply has exactly three parts of chat text, each under its bold label, followed by the ask described below, and nothing else: no intro line, no closing line.

**What I understood**

- The first bullet says what the user is really after: the outcome they want and the problem it removes for them.
- Then one bullet for each thing the user will get when you are done.
- One bullet for what stays out, only when the scope could be misread.
- Where the prompt reads two ways, write the reading you picked as a plain bullet here.

**What I would add or change**

- One bullet for each thing you would add or change: something the ask needs but leaves out, a place where it is wrong or clashes with something already decided or already built, or a simpler or better route.
- For an addition, say what you would add and why. For a change, say what the user asked, what you would do instead, and why. Keep each to one or two sentences, so Correct accepts it.
- When there is nothing to add or change, this part is one line: "Nothing, it holds as you said it."

**The plan**

- 3 to 6 numbered steps, written either as user stories or as the flow, whichever reads better for this task. Pick one form and keep it for the whole plan.
  - A user story is one or two short sentences: who does what, then what they see happen.
  - A flow step is one or two short sentences: what happens next, and who sees it.
  - For work nobody clicks through, say what will behave differently and for whom.
- No logic lines under the steps: never spell out what is checked, in what order and what happens in each case. Give the logic only when the user asks for it.
- Steps that come from What I would add or change are part of the plan, so Correct builds exactly this plan.

Rules for all three parts:

- Never talk about code unless the user asks for it: no files, endpoints, classes, functions, tables, libraries, commands, tests or pseudocode. Work those out yourself while building.
- Talk to the user as "you", in simple English and in your own words. Repeating or reshuffling their phrasing proves nothing. Keep only the real names of the pages and features they mentioned.
- Under What I understood and What I would add or change, say what the user will end up with. The flows go only under The plan. No lists of options anywhere.
- No questions in the bullets: the ask is the only question.
- Never correct the user's English.
- Usually 3 to 6 bullets under What I understood. More means they are too detailed.

Example, for a request to save Inbox filters and give the whole team one default filter:

Echo, wrong:

- In the Inbox, save filters like open convs + unread, switch between them, use none of them, or make one the default for the team.

Understood, right:

**What I understood**

- You want to stop rebuilding the same Inbox filters by hand: the sets you use often stay one click away, and the Inbox opens on the one you work from.
- You get filter sets you can save under a name, switch between, and clear back to no filter.
- You get one set marked as the default the Inbox opens on.

**What I would add or change**

- You asked for one default for the whole team. I would let each person pick their own default and keep the saved sets shared, because two agents rarely work from the same filter.
- I would also let you rename a saved set, because names go stale as your work changes.

**The plan**

1. You set your filters in the Inbox and save them under a name, and the whole team sees that set. Anyone can rename it later.
2. You open the list of sets and pick one, and the Inbox shows only the conversations that match. Clearing it brings them all back.
3. You mark one set as your default, and your Inbox opens on it from then on. Your teammates keep their own.
4. You open the list before anyone has saved a set, and it offers to save your first one. If the list cannot load, it says so and lets you retry.

Then the ask, with the question "Did I get you right?" and the options Correct and False.

The reply is allowed even though it comes before the work: it is an exception to any rule about keeping replies terse, which still governs everything after it.

## The ask

Right after the three parts, call AskUserQuestion once, with one single-select question, so the user gets a notification. The three parts in the chat carry everything the user judges; the dialog only asks whether they are correct. If AskUserQuestion is not available, end the reply after the three parts and wait for the answer in the chat.

- Header: `ugetme`.
- Question: "Did I get you right?" and nothing more.
- Options, in this order, with no previews:
  - `Correct`, described as "Build it as written above."
  - `False`, described as "Type the correction in Other, below."
- The correction goes in the text box the dialog adds below the options (Other), because an option cannot carry its own text box.

## Then stop

After the ask, do no work, no other tool calls and no investigation until the user confirms.

- `Correct`, or "correct", "go", "yes", "do it" or similar typed in Other or in the chat: do the task as written above, with every point under What I would add or change, without repeating the bullets. Notes added to `Correct` are corrections to apply while doing it.
- A correction, typed in Other, added as notes to `False`, or written in the chat: show only the bullets and steps that changed, under the same three labels, then ask again the same way. When the correction also says to go ahead, apply it and do the task instead.
- `False` with nothing typed: reply with only "What did I get wrong?" and end the turn. Treat the answer as a correction.
- A dismissed question, or a result saying nobody answered or the question timed out: that is no go. End the turn with one line saying you are waiting for their answer, and do nothing else. Never fall back on your own judgment to start the work.
