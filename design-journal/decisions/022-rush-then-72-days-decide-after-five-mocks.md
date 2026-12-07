---
id: decision-022-rush-then-72-days-decide-after-five-mocks
type: decision
date: 2026-12-07
topic: schedule
summary: The plan is a two-week rush through the whole course (7 to 20 December 2026), 11 two-hour days over Christmas with 24 to 26 December off, then 72 one-hour study days from 4 January to 1 April 2027, ending in five whole practice exams in five days and a day to decide whether to sit the exam on Saturday 3 April or study two more months.
tags: [schedule, momentum, study-plan, exam-date, practice-exams, rest-days]
status: accepted
related: [decision-021-one-hundred-days-four-phases, decision-019-step-by-step-help, logbook-2026-12-07, preferences, glossary]
---

# 022 A two-week rush, then 72 days, then decide after five practice exams

## Context

The 100-day plan (decision 021) started on 1 December. By 7 December no study day had been done from this session's point of view, and Jason asked to restructure "one more time". He wrote: "Start from 7 Dec and assume 2 weeks where I go through the entire course and just rush through the materials and understand them. Then, after that, an hour of work a day to go through it more methodically, and the prep goes until end of March. Give me 3 months until first exam."

While the plan was being rebuilt he added: "At end of March the plan is to take a mock exam once a day for 5 days, look at results, and decide whether to take the exam OR to have another 2 months of study to tighten up".

## Options considered

- Count the three months from 7 December, with the exam in early March. Rejected: it conflicts with "the prep goes until end of March".
- Study through Christmas, starting the methodical part on 21 December. Rejected: nothing in the message cancels the Christmas break, and keeping it makes the methodical part run from 4 January to the end of March, which is the "3 months" Jason asked for.
- Keep three practice exams split over two days each, as in decision 021. Built first, then replaced when Jason's second message arrived.
- Chosen: the plan below.

This decision replaces decision 021.

## Decision

- 7 to 20 December, "See the whole course": 14 days, one hour each, with no rest day. Day 1 is the exam guide. Days 2 to 13 read all 30 lessons fast, two or three a day. Day 14 is the test of all five sections. Nothing is built.
- Christmas (21 December to 3 January) and the February holiday (8 to 14 February) stay off. The optional flashcard days at Christmas are gone, because the flashcards are now made in January.
- 4 January to 1 April is 72 study days, labelled "Day 12 of 72 · Step by step · Agents". January, February and March keep three rest days each.
- Days 1 to 48, "Step by step": every lesson is read, built and tested, section by section, in order of each section's share of the marks: Agents (10 days), Claude Code (10), Prompts and output (10), Tools and MCP (8), Context and reliability (10). Each section ends with 20 questions and a fix of the worst two.
- Days 49 to 58, "Exam guide exercises": all four exercises, five steps each, in empty folders.
- Days 59 to 65, "Pull it together": the six exam situations, five builds from memory, the sample questions and the common mistakes.
- Days 66 to 70, 26 to 30 March: one whole practice exam a day, two hours each. These are the only days longer than one hour.
- Day 71, 31 March, "Decide": put the five scores side by side, then sit the exam or study two more months.
- If Jason sits it: 1 April is the last study day, 2 April is rest and the exam is Saturday 3 April 2027. The exam is not booked before 31 March. Day 1 no longer includes booking.
- The ten sprints are gone. Their lessons are now studied in their sections.

## Change later the same day: two hours a day over Christmas

Jason: "Add 2 hours of study per day during Xmas please as I will have more time. Omit Xmas Eve, Xmas Day and Boxing Day".

- 21 to 23 December and 27 December to 3 January are now 11 study days of two hours. Only 24, 25 and 26 December are off.
- Each two-hour day does two days of the step-by-step lessons: Agents (5 days), Claude Code (5 days) and the first two days of Prompts and output (1 day). Its card names the four half-hour jobs, and "Show me how, step by step" holds the full words.
- Option rejected: new revision work at Christmas with the January plan untouched. Bringing the lessons forward uses the time when Jason has most of it, straight after the rush.
- The 22 days this frees after Christmas go to slower exercises (one step a day for the whole hour, 20 days in place of 10) and a new "Second pass" of 12 days: each section's common mistakes, four questions of his own, 20 questions and a fix, then two days on his weakest topics. This fill is Claude's choice. Jason asked only for the Christmas hours.
- Labels now count 83 days: "Day 12 of 83 · Step by step · Prompts and output". 4 January is day 12.
- No rest day falls in the Christmas block. January, February and March keep three each.

## Two more changes the same day: the calendar ends on 31 March, with a decision point

Jason: "set it up so the whole calendar ends on march 31 please", then "have a section called 'decision point' with my 3 options - take exam, another 2 months for weak areas, 6 months for further deep practice" and "put that below the calnedar itself".

- The plan's last day is now 31 March, the day to decide. The last study day, the rest day and the exam day in April are gone. Labels count 82 days.
- The calendar has no exam day. The site no longer needs one: the "Exam day" entry in the calendar key shows only when the plan has one, and the link reads "Show every week of the plan".
- A "Decision point" section sits under the full calendar and its key, with the three options as a numbered list. The day's card and its step-by-step help name the same three options.
- Earlier text in this decision that mentions 1 to 3 April and an exam on Saturday 3 April no longer applies.
- If Jason books the exam, an exam day has to be added to `scripts/build-plan.py` by hand.

## Why

- Jason set the shape himself, in two messages.
- Saturday 3 April is the first Saturday after the end of March. Easter Sunday is 28 March 2027, so the Saturday before is Easter weekend.
- The rule Claude wrote for the decision day ("if your last three scores are all above the pass mark, book") is Claude's suggestion. Jason gave no threshold.

## Checks

- `scripts/build-plan.py` stops if the rush is not 14 days, the plan is not 72 days or any day is empty.
- `npm run build` passed. `npm run check:flows` passed after two fixes to the checks themselves: the calendar now shows five months, and the check for a missed day looked for wording the site stopped using on 26 October.
- Not checked: whether the exam can be booked three days ahead, and whether the study site's practice exam gives different questions on each of five sittings.

## Consequences

- The two further months are not planned. If Jason chooses them on 31 March, the plan must be rebuilt then, from his two weakest sections.
- The site needs an exam day to work, so 3 April shows as "Exam day, if you chose to sit it".
- Lessons 1.1 to 1.3 have no reading day in the 72 days. They are read in the rush and built on days 1 and 2.
- The 100-day plan is kept at `artefacts/2026-12-07-schedule-15-may-exam.json`, with its script beside it.
