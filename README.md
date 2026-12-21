# agent-skills

My Claude Code skills.

## Install

Install all of them:

```bash
npx skills add DevKazonovic/agent-skills
```

Or copy one folder from [`skills/`](skills) into `~/.claude/skills/`.

## Skills

- [`brainstorm`](skills/brainstorm/SKILL.md): Judges your idea or plan. You get a verdict, your assumptions with corrections, a full brainstorm and a build order. It never agrees or praises. It runs only when you type `/brainstorm`.
- [`design-board`](skills/design-board/SKILL.md): Runs every design job the way a designer works, on one design board per project in Claude: real references first, then two or three rendered options you compare and pick from, then the build.
- [`dr`](skills/dr/SKILL.md): Debug and report. Finds the cause of a bug, then reports only three things: the problem, how to reproduce it, and the fix. It changes no code until you say "fix it". It runs only when you type `/dr`.
- [`missing`](skills/missing/SKILL.md): Lists what your plan or design does not cover yet, split into existing features that must change and new parts still to design, each with a pick. It runs only when you type `/missing`.
- [`ugetme`](skills/ugetme/SKILL.md): Shows you what Claude understood from your prompts in short bullets, then waits for your go before doing any work.

## Other skills I use

- [emilkowalski/skills](https://github.com/emilkowalski/skills): `animate`, `animate-expo`, `animation-vocabulary`, `apple-design`, `ask-sonner`, `emil-design-eng`, `find-animation-opportunities`, `improve-animations`, `pick-ui-library`, `prototype`, `review-animations`, `write-swift`.
- [mattpocock/skills](https://github.com/mattpocock/skills): `grill-me`, `grilling`.
- [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills): `web-design-guidelines`.

## License

[MIT](LICENSE)
