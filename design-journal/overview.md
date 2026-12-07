---
id: overview-cca-prep-2027
type: overview
date: 2026-12-07
summary: One-screen state of the cca-prep site and Jason's exam study: the rush-then-72-days plan now in force, what is open and what to watch out for.
tags: [overview]
status: active
related: [decision-022-rush-then-72-days-decide-after-five-mocks, decision-021-one-hundred-days-four-phases, decision-019-step-by-step-help, decision-018-live-site-with-gate-and-storage, decision-015-shareable-app-separate-project, decision-012-missed-and-caught-up, decision-010-study-notes, logbook-2026-11-26, logbook-2026-11-11, logbook-2026-11-10, preferences, glossary, training-manual]
---

# cca-prep-2027 Overview

## What this is

A calm, minimal study site, built from sanctum, for Jason's Claude Certified Architect (Foundations) exam. The exam is not booked and has no date. The plan ends on 31 March 2027 with a decision point (decision 022).

## Where things stand

- Five tabs: Course, Progress, Momentum, Notes, Pet.
- Jason uses only the live site, https://cca-prep-2027.vercel.app, behind a password gate (decision 018). Do not start or offer the local server. Run locally only to test a code change before a deploy.
- Jason asked for a new plan on 7 December 2026 (decision 022). It replaces the 100-day plan.
- 7 to 20 December is a two-week rush: all 30 lessons read fast, one hour a day, no rest day, nothing built.
- 21 December to 3 January is 11 two-hour days on the Agents and Claude Code lessons. Only 24, 25 and 26 December are off. The February week (8 to 14 February) is off.
- 4 January to 1 April is 72 study days of one hour, with three rest days a month: the rest of the lessons (26 days), the exam guide's exercises at one step a day (20), a second pass over every section (12) and a week pulling it together (7). Day labels count 82 days from 21 December.
- 26 to 30 March is one whole practice exam a day, two hours each. 31 March is the decision point and the calendar's last day. The three options are: take the exam, two more months on weak areas, or six more months of deep practice. They show under the calendar on Momentum. None of the three is planned yet.
- Most days hold two half-hour jobs. The Momentum calendar shows December to March.
- `scripts/build-plan.py` writes the schedule; run `scripts/build-how-to.py` after it. Days with no study guide link have a "Show me how, step by step" button (decision 019).
- The logbook and weekly notes are kept off GitHub on purpose.

## Recent sessions

- 7 Dec: plan rebuilt as a two-week rush, then 72 days, then five practice exams and a decision on 31 March.
- 26 Nov: plan rebuilt twice, ending as 100 study days in four phases, three rest days a month, exam on 15 May 2027.
- 11 Nov: changed the site password, moved to online only, added step-by-step help for days with no study guide link.
- 10 Nov: deadline to pass set at 30 June, exam moved to 26 June, site went live behind a password gate.

## Open questions

- Can the exam be booked for Saturday 15 May 2027?
- Does the study site's practice exam give new questions each time? Six sittings assume it does.
- Does Jason agree with the lessons chosen as "highest value" for days 11 to 40? Claude chose them; the exam guide gives marks by section only.
- Is the practice project `~/projects/refund-helper` or practice-helper? The how-to steps assume refund-helper.
- What is "jev"? Jason thinks it compresses prompts.
- Does Shortbread's face still flicker?

## Next steps

- 1 December, day 1: read how the exam works, then book it for 15 May.
- Look at the live pages behind the password. Only the deploy was confirmed on 26 November.
- Fix the folder name in `scripts/build-how-to.py` if the practice project is not refund-helper.
- Move the API key out of `~/.zshrc` into the course folder only.

## Key decisions

- [001](decisions/001-sanctum-copy-and-study-log.md) Separate app, append-only study log
- [002](decisions/002-course-order-and-milestones.md) Course order and milestones
- [003](decisions/003-progressive-disclosure-rebuild.md) Progressive disclosure
- [004](decisions/004-white-geist-pet.md) White, Geist, Pet tab
- [007](decisions/007-recommendations-removed.md) Recommendations removed
- [008](decisions/008-study-rewards.md) Small rewards for studying
- [009](decisions/009-new-study-plan.md) Study guide links, no catch-up
- [010](decisions/010-study-notes.md) Notes tab
- [011](decisions/011-night-mode.md) Night mode
- [012](decisions/012-missed-and-caught-up.md) Missed and Caught up
- [013](decisions/013-infra-bar-shortcut.md) Infra bar shortcut
- [015](decisions/015-shareable-app-separate-project.md) Shareable app is a separate project
- [018](decisions/018-live-site-with-gate-and-storage.md) Live site with password gate and storage
- [019](decisions/019-step-by-step-help.md) Step-by-step help for days with no study guide link
- [021](decisions/021-one-hundred-days-four-phases.md) One hundred days in four phases, exam on 15 May. Replaces 016, 017 and 020.

## Watch out for

- The plan has no catch-up days. A missed day must be doubled up or done on a rest day, or the count of 100 slips.
- Jason rejects empty calendar days ("dead days"). `build-plan.py` stops if any day before the exam is empty.
- Jason changes plan details in quick messages. Follow the newest one.
- Commit as the personal email in this repo, or Vercel blocks the deploy.
- To change a Vercel setting, remove it and add it again, check `vercel env ls`, then redeploy.
- The site password is in the Mac Keychain as `cca-prep-2027-site-password`, account name `cca-prep-2027`. Never write it in the journal or in chat.
- Renaming a day's title in `build-plan.py` loses its how-to steps until `build-how-to.py` uses the same title.
- `.preship`, the pre-push check, is missing from the project folder.
- `ANTHROPIC_API_KEY` is in `~/.zshrc`, so Claude Code may bill the key instead of the claude.ai login.
- `pip3` is the old Python 3.9. On this Mac, add `--system-certs` when a `uv` download fails (Netskope).
- Fixes made in cca-prep-engine do not reach this site unless copied by hand.
- No guilt: no streaks, badges or counts of missed days.
- The official exam guide (v1.0, July 2026) is the only authority for course content.
