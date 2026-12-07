---
id: glossary
type: glossary
date: 2026-04-19
topic: knowledge-base
summary: Plain definitions of words with a special meaning in this project, such as COMPASS, Caught up, infra, EXAM TRAP, Shortbread, the build brief, the gaps list, cca-prep-engine, Show me how, the how-to file, the 100 days, phases, sprints and rest days.
tags: [vocabulary, convention]
status: accepted
related: [decision-021-one-hundred-days-four-phases, logbook-2026-11-26, decision-019-step-by-step-help, logbook-2026-11-11, decision-015-shareable-app-separate-project, decision-006-schedule-in-momentum, decision-004-white-geist-pet, decision-009-new-study-plan, decision-010-study-notes, decision-012-missed-and-caught-up, decision-013-infra-bar-shortcut, logbook-2026-10-26, logbook-2026-10-28, exp-2026-10-28-stage3-unsourced-fact]
---

# Glossary — cca-prep-2027

Short, unambiguous definitions of project-specific vocabulary. For humans onboarding, and for any AI scanner resolving terms without guessing.

---

## COMPASS

Jason's study system for the exam (18 October 2026), combining Tim Ferriss's DiSSS and CaFE into one ordered list in plain words:

- **Cut** into pieces. (Deconstruction)
- **Optimise** for what really matters: the 20% that earns 80% of the marks. (Selection; "Only" and "Omit" were tried first)
- **Map** how you will learn. (Sequencing)
- **Plan** your time in pomodoros. (Frequency)
- **Anchor** every new idea to one you have already learnt. (Encoding)
- **Squeeze** what you have learnt onto one page. (Compression)
- **Set** up the stakes so you do not give up. (Stakes)

Replaces the word DiSSS, which Jason found ugly. Not shown in the app.

## Catch-up

Minutes from a missed Core, Preparation leave or Light review session, moved to later Flexible or Optional buffer days, at most 60 minutes on any day. Worked out afresh from the marks; the schedule file never changes. See decision 006. Outdated: the new plan has no catch-up (decision 009). A missed day can instead be marked Caught up (decision 012).

## Caught up

A button on a missed day in Momentum. It flashes green and turns the day's light red box green, with no time logged. See decision 012.

## Shortbread

The 3D bear on the Pet tab, copied unchanged from the sanctum project. A flat picture of him also peeks in as a reward after a session is marked Done. See decisions 004 and 008.

## Plain words file

`scripts/plain-words.json`. It maps each sentence in the schedule spreadsheet to a very simple version. The importer swaps the simple version in, so the spreadsheet itself never changes. Outdated since 22 October: the new plan uses `scripts/plain-plan.json`, a plain title and task for each study day, keyed by date.

## Infra, code and Wflow

Three marks in the notes editor, each shown in Paper Mono on its own tint (lilac, sand, light green). Code and Wflow words come from a word list (`notes/terms.json`) and are marked everywhere. Infra is marked one place at a time by typing a bar before the word, such as `|agent`; the bar then hides. See decisions 010 and 013.

## EXAM TRAP

Words Jason types in a note to flag a common exam mistake. The editor shows them in dark red, but the saved file keeps plain words.

## SDK practice folder

`~/projects/anthropic-sdk`, outside this project. It holds the Anthropic Python SDK, installed with `uv` on 26 October 2026, for the course's coding exercises. Run files there with `uv run python file.py`. Since the same day, plain `python3` (3.13) also has the SDK, so scripts on the Desktop run too.

## Build brief

`~/Desktop/build-brief-1.1-to-1.3.md`, outside this project. It joins the build exercises from lessons 1.1 to 1.3 on claudecertificationguide.com into one project in three stages: a tool loop, a coordinator with subagents, then sources and parallel subagents. Each stage is a script on the Desktop (such as `stage2_coordinator.py`, `stage3_context.py`) that writes a report. Finished on 28 October 2026, with the stage 2 fusion fix left out on purpose.

## Gaps list

A separate list in the stage 3 finding format where a subagent puts notes such as "my sources are weak" or "I found nothing on this". It keeps those notes out of the list of facts. See exp-2026-10-28-stage3-unsourced-fact.

## cca-prep-engine

The shareable version of this app, in `~/projects/cca-prep-engine`, started 29 October 2026. It works for any Claude exam, keeps each person's data in their browser and uses Claude to build study plans. It has its own journal. See decision-015-shareable-app-separate-project.

## Show me how

The "Show me how, step by step" button on a day's card in Momentum, added 11 November 2026. It appears only on days with no link to the study guide. It opens a box with what the day is for, numbered steps, text to copy and how to tell you have finished. See decision-019-step-by-step-help.

## How-to file

`src/content/how-to.json`, the steps behind the Show me how button. `scripts/build-how-to.py` writes it. Each set of steps is matched to a day by the day's title, so renaming a day in `scripts/build-plan.py` loses its steps until the title is changed in both scripts.

## Practice project

The folder where Jason builds the course's hands-on exercises, starting with a JSON file of five customers and their orders. The how-to steps assume it is `~/projects/refund-helper`. Not confirmed: Jason also has a project called practice-helper.

## Long session dot

The small dot under a date on the Momentum calendar. It marks a day planned at 2 hours or more; the key calls it "Long session: 2 hours or more".

## The 100 days

The 100 one-hour study days of the current plan, from 1 December 2026 (day 1) to 13 April 2027 (day 100). Only study days are counted: holidays and rest days are skipped. Labels read "Day 12 of 100". See decision-021-one-hundred-days-four-phases.

## Phase

One of the four parts of the 100 days: "See the whole course" (days 1 to 10), "What decides the mark" (11 to 40), "Hard practice" (41 to 50) and the sprints (51 to 100).

## Sprint

Five study days in a row in days 51 to 100: learn one new lesson, practise, answer 20 questions, fix the worst two, review. There are ten.

## Rest day

A planned day off. Each month has three, spread evenly, and they do not count towards the 100 days. They replaced the spare Friday on 26 November 2026. Different from a holiday, which is a block of days off (Christmas, the February week).

## Two-job day

A one-hour day made of two half-hour jobs. The card reads "First half hour: ... Second half hour: ...", and the Show me how button joins the steps for both jobs. In `scripts/build-plan.py`, `two()` makes one.

## The rush

The first two weeks of the plan of 7 December 2026 (decision 022): 7 to 20 December, 14 days with no rest day, reading all 30 lessons fast and building nothing.

## The 72 days

The one-hour study days from 4 January to 1 April 2027 that follow the rush (decision 022). They replace "the 100 days".

## Decide day

31 March 2027, the last day of the calendar. Also called the decision point, which is the name of the section under the Momentum calendar. Jason looks at five practice exam scores and picks one of three options: take the exam, two more months on weak areas, or six more months of deep practice (decision 022).
