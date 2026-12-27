---
name: design-board
description: Run every visual design job (a page or a section, a component, colours, type, a logo, an app screen) the way a professional designer works. Real references first, then my own pick, built and checked on the running page, and the user says what to change. Two or three rendered options to compare in Preview only when the user asks for options. Use when a task needs a look decided or changed, or when the user asks for design options or says a design looks bad.
---

# design-board

The user is not a designer: they judge a design by seeing it, not by reading about it. Left alone, my designs drift to the safe, common look of the web, which Anthropic calls distributional convergence. What works instead:

- real references before drawing anything,
- one clear direction, built for real, never described,
- my own screenshot check before the user sees anything,
- every pick recorded, so no session starts from zero.

## A design job

This is the default, and it shows no options. The user's call on 2026-12-26: "just start with u re pick", "if i don't like it we will change it".

1. **Read the picks.** The Design System section of the app's CLAUDE.md holds every pick. Never re-ask one and never break one.
2. **Brief.** One line on what this part must do for the reader, and the picks it must keep.
3. **References.** 4 to 8 real products that do this part well: the category's best, plus one or two from outside it. One line each on what to take from it. Use products you know well or find with web search; never scrape a site that blocks bots.
4. **Build my pick** properly in the project's design system. Load `frontend-design` first and write down the defaults to avoid. Real copy, real data, the project's own fonts and colours.
5. **Check before showing.** Screenshot it and look at it next to the references. Fix spacing, hierarchy, alignment and contrast (4.5:1 for text), shoot again, two or three passes. Run Impeccable's detector on the running page. The user judges taste, never obvious mistakes.
6. **Show it** running, with one line on the idea behind it. The user says what to change.
7. **A rejected design** gets a new one built straight away. Never answer a rejection with ideas in words or with a round of options.
8. **Record** what the user keeps in the Design System section of the app's CLAUDE.md.

A round of options, below, runs only when the user asks for options.

## Where a round lives

- No artifacts: a round is never published, pinned or uploaded anywhere. The user's call: "don't do artifacts".
- The options are screenshots in the session's scratchpad, named `option-a.png`, `option-b.png` and `option-c.png`, opened together in Preview with `open -a Preview <files>`. The reply gives each screenshot's full path.
- Picks live in the Design System section of the CLAUDE.md of the app they belong to.
- Light mode only. Desktop width only until the user confirms the whole feature; phone and dark screenshots then come as one more set, opened the same way.

## A round

1. **Picks, brief and references**, as in steps 1 to 3 of a design job.
2. **Options.** Two or three clearly different directions, each a complete answer you can name in a few words. Never three shades of one idea, and never a weak option added to fill the row. Load `frontend-design` first and write down the defaults to avoid. Real copy, real data, and the project's own fonts and colours unless the round is choosing them.
   - Build each option as a real page: in the project's code on a throwaway route when the project runs, otherwise as an HTML page in the scratchpad. A phone app screen is a 390×844 page.
   - Show a section inside the full page, between its real neighbours. A section judged alone looks fine and then sits wrong on the page.
3. **Check before showing**, each option, as in step 5 of a design job.
4. **Show the round.** Open the screenshots in Preview. The reply gives one line per option (`A. <idea>`, `B. <idea>`, `C. <idea>`), each screenshot's full path, and `My pick: B, because ...`.
5. **The pick.** The user says it in the chat. A mix is welcome ("B's hero with A's cards"): NN/g measured that merging the best parts of parallel designs scores higher than refining the best single one. Render the mix as option D, show it the same way and confirm it before building.
6. **A rejected round** gets new rendered directions. Never answer a rejection with ideas in words.
7. **Build the pick** properly in the project's design system and delete the throwaway option code. Then add the pick to the Design System section of the app's CLAUDE.md.

A change the user spelled out exactly (a colour value, a word, a size) needs none of this: build it.

## Mechanics

- Screenshots: `node <this skill's folder>/screenshot.mjs <outDir> <name> <url> [<name> <url> ...]`. It drives the Mac's Chrome with a throwaway profile at 1440 px wide, light mode, full height, and prints each shot's size in CSS pixels. `HIDE='<css selector>'` hides overlays such as a cookie banner. `WIDTH=390` shoots a phone screen.
