---
name: design-board
description: Run every visual design job (a page or a section, a component, colours, type, a logo, an app screen) the way a professional designer works, on the project's one design board in Claude. Real references first, then two or three rendered options the user compares and picks from on the board, then the build. Use when a task needs a look decided or changed, when the user asks for design options or says a design looks bad, and before making any artifact.
---

# design-board

The user is not a designer: they judge a design by seeing it, not by reading about it. Left alone, my designs drift to the safe, common look of the web, which Anthropic calls distributional convergence. What works instead:

- real references before drawing anything,
- two or three clearly different directions, rendered, never described,
- my own screenshot check before the user sees anything,
- every pick recorded, so no session starts from zero.

## The board

- One per project: a Design canvas artifact titled `<Project> design board`, pinned to the user's sidebar. It is the only artifact made without being asked.
- Find it first: `list_artifacts` with `query: "design board"`. Never make a second one. When the project has none: `guide` with `intent: "design"`, then `create_from_type` with the type slug it gives and the title, then `pin_artifact`.
- Pages, in this order:
  - `Current look`, the page the board opens on: full-height screenshots of the built style guide and the main pages, and one sticky, `Picks so far`, with one line per decision the user made.
  - One page per round, oldest first, named after the part: `Newsletter`, then `Newsletter 2` for a second round. Its title note says where it stands: `Newsletter: options`, later `Newsletter: B is picked`. A page with a single artboard says it in the artboard's title instead.
- Plans, reports, research, diagrams and demos never go on the board, and never become artifacts unless the user asks for one by name.
- Light mode only. Desktop width only until the user confirms the whole feature; phone and dark screenshots then go on the same round page as one more row.
- One publish per round, when its options are ready. Never republish for a small tweak.

## A round

1. **Read the picks.** `read_file` on the board's `project/canvas.json`: its notes hold every pick. Never re-ask one and never break one.
2. **Brief.** One line on what this part must do for the reader, and the picks it must keep.
3. **References.** 4 to 8 real products that do this part well: the category's best, plus one or two from outside it. One line each on what to take from it. Use products you know well or find with web search; never scrape a site that blocks bots.
4. **Options.** Two or three clearly different directions, each a complete answer you can name in a few words. Never three shades of one idea, and never a weak option added to fill the row. Load `frontend-design` first and write down the defaults to avoid. Real copy, real data, and the project's own fonts and colours unless the round is choosing them.
   - Build each option as a real page: in the project's code on a throwaway route when the project runs, otherwise as an HTML page in the scratchpad. A phone app screen is a 390×844 page.
   - Show a section inside the full page, between its real neighbours. A section judged alone looks fine and then sits wrong on the page.
5. **Check before showing.** Screenshot each option and look at it next to the references. Fix spacing, hierarchy, alignment and contrast (4.5:1 for text), shoot again, two or three passes. Run Impeccable's detector on the running page. The user judges taste, never obvious mistakes.
6. **Publish the round** on a new page: a title note `<Part>: options`, a `References` artboard (each product as a link with its line), the options side by side as screenshot artboards titled `A. <idea>`, `B. <idea>`, `C. <idea>`, and a sticky `My pick: B, because ...`. Then give the user the board link and one line per option.
7. **The pick.** The user comments on the option they want with Send to Claude ticked, which wakes this session, or says it in the chat. Read comments with `read_comments`. A mix is welcome ("B's hero with A's cards"): NN/g measured that merging the best parts of parallel designs scores higher than refining the best single one. Render the mix as option D on the same page and confirm it before building.
8. **A rejected round** gets a new page, `<Part> 2`, with new rendered directions. Never answer a rejection with ideas in words.
9. **Build the pick** properly in the project's design system and delete the throwaway option code. Then one publish: fresh `Current look` screenshots, the round's title note set to `<Part>: B is picked`, and one line added to `Picks so far`.

Skip the round for a change the user spelled out exactly (a colour value, a word, a size): build it, and the next round's publish refreshes `Current look`.

## Mechanics

- Read only `project/canvas.json` and the files you change. Re-read `canvas.json` right before each publish, keep every key and entry you are not changing, and never place frames from memory: the user moves things.
- Screenshots: `node <this skill's folder>/screenshot.mjs <outDir> <name> <url> [<name> <url> ...]`. It drives the Mac's Chrome with a throwaway profile at 1440 px wide, light mode, full height, and prints each shot's size in CSS pixels. `HIDE='<css selector>'` hides overlays such as a cookie banner. `WIDTH=390` shoots a phone screen.
- Upload a round's screenshots in one `upload_asset` call on the board; each comes back as a `/_blob/<id>` url.
- One artboard per screenshot, from `screenshot-artboard.dc.html` in this folder: replace `__TITLE__`, `__SRC__`, `__ALT__`, `__WIDTH__` and `__HEIGHT__` with the shot's CSS size. An artboard is at most 8000 px tall: for a taller shot, scale width and height down together.
- In `canvas.json`: the page in `pages`; per artboard a `boards` entry with `x`, `y`, `w`, `h`, `title` and `page` (80 px between frames in a row, 120 between rows) and its path in `order`; a title note (`kind: "title1"`, `y: -300`, only above several artboards) and stickies (with `w`). Give every entry a `page`: one without lands on the first page.
- Publish with `publish_files`, `mode: "patch"`: the new and changed files plus `canvas.json`. A publish in this session arms the comment wake-up; in a later session call `watch` on the board.
- An artboard that is not a screenshot: read the Design type's `format.md` and `craft.md` with `describe_type` first.
