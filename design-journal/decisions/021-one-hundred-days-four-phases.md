---
id: decision-021-one-hundred-days-four-phases
type: decision
date: 2026-11-26
topic: schedule
summary: The plan is 100 one-hour study days from 1 December 2026 to 13 April 2027 in four phases (see the whole course, what decides the mark, hard practice, ten sprints), with three rest days a month, then six practice exams and the exam on Saturday 15 May 2027.
tags: [schedule, momentum, study-plan, exam-date, hands-on-practice, sprints]
status: superseded
related: [decision-020-one-hour-a-day-exam-in-march, decision-016-thirty-minutes-a-day-two-tries, decision-017-pass-by-30-june, decision-019-step-by-step-help, logbook-2026-11-26, preferences, glossary]
---

# 021 One hundred days in four phases

## Context

Jason, 26 November 2026, an hour after decision 020 went live: "OK I think we have been approaching this all wrong. Here is my new idea. Structure it so I've got exactly 100 days to pass this."

He then set the shape: "10 days should be spent tearing through the entire course, looking over ALL the course materials to understand the whole. Then, 30 days should be spent studying the highest value areas which make up the chunkiest bit of the course's marking structure e.g. the bits that determine if I pass or fail ... then, 10 days should be spent doing hard technical practice of everything learnt in the last 40 days. That leaves me with 50 days to then do a loop of learning, practicing, testing in short agile sprints, over and over, until I knwo the whole curriculum. Assume after 100 days of study is done, I have approximately 3 further weeks to drill mock exams."

And on the dates: "this will go to end of april now and thats fine. lets get it DONE".

## Options considered

- 100 days in a row from 1 December with no days off, exam on 31 March. Built first, then dropped when Jason said the plan could run to the end of April.
- 100 study days with Fridays spare and the holidays off. Rejected: day 100 falls on 17 April and the exam in May.
- 100 study days with only Christmas and the February holiday off, then practice exams with Fridays spare. Chosen first: day 100 was 31 March and the exam Saturday 24 April.
- The same, with three rest days a month in place of spare Fridays and the exam on a date Jason named. This is the final form, set out below. It was reached in four further changes on the same day.

This decision replaces decision 020 (one hour a day, exam on 27 March) and, through it, decisions 016 and 017.

## Decision

- Only study days are counted. Christmas (21 December to 3 January) and the February holiday (8 to 14 February) are off.
- Every month has three rest days, spread evenly over its days that are not holiday. Jason: "instead of spare days can we please have 3 x off/rest days per month. If we need to push this into may that is fine". A rest day that would fall just before a holiday moves three days earlier. Day 100 is 13 April.
- Days 1 to 10, "See the whole course": day 1 is the exam guide and booking the exam. Days 2 to 10 skim all 30 lessons, three or four a day. Nothing is built.
- Days 11 to 40, "What decides the mark": day 11 is the test of all five sections. The other 29 days are split by each section's share of the marks in the exam guide: Agents 27% (8 days), Claude Code 20% (6), Prompts and output 20% (6), Tools and MCP 18% (6), Context and reliability 15% (3). The lessons studied are 1.1 to 1.6, 3.1 to 3.4, 4.1 to 4.4, 2.1 to 2.4, 5.1 and 5.2, each read, built and tested.
- Days 41 to 50, "Hard practice": exam guide exercises 1 and 2 in full, exercise 3 steps 1 to 3 and exercise 4 steps 1 and 2, all in empty folders, plus four builds from memory.
- Days 51 to 100: ten sprints of five days. Each sprint learns one new lesson (1.7, 3.5, 3.6, 4.5, 4.6, 2.5, 5.3, 5.4, 5.5, 5.6), practises, sits 20 questions on its section and fixes the worst two, then reviews. The six exam situations and the last five exercise steps sit inside the sprints.
- 14 April to 13 May: six practice exams, each as two one-hour sittings, a marking day and a day rebuilding the two weakest topics, then three last days. May has one rest day before the exam, 8 May, plus the rest day on 14 May. No day is spare: Jason asked "whats up with april why so many dead days" when the first version left Fridays free. 14 May is rest. The exam is Saturday 15 May 2027. The date first landed on Sunday 9 May; Jason said "no sit the exam on wesnesday ok", then, once it was set to Wednesday 5 May, "sit exam on 15 may". The practice exams grew from four to six so that no day is left empty before it. It is not booked.
- Week labels now read "Day 12 of 100 · What decides the mark · Agents".

## Why

- Jason set the shape himself. He wants to see the whole course first, then spend most time where the marks are, then practise, then repeat short loops.
- A fixed count of 100 gives the plan a visible end. The earlier plans had slipped: one session was logged in the 16 days before this one.
- The section weights are the only marking facts the exam guide gives, so they set how days 12 to 40 are shared out.
- Rest days replaced spare days because Jason read empty calendar days as "dead days". A rest day is planned time off, so the calendar has no gaps.

## Checks

- Run in a test copy on port 3026 with an empty study log and the clock set to 2 December, 6 February and 5 April. The cards fit one screen and the calendar showed the right months.
- `npm run check:flows` (the automated browser checks) and `npm run build` passed after each change, and each new version deployed.
- `scripts/build-plan.py` stops with an error if any day before the exam is left empty.
- Not checked: the live pages behind the password, and whether 15 May can be booked.

## Consequences

- The guide gives marks by section, not by lesson. Picking each section's first lessons as "highest value" is Claude's judgement: the later lessons build on them.
- There are no catch-up days. A missed day has to be doubled up or done on a rest day, or the day count slips.
- Context and reliability gets only two lessons before the sprints, so sprints 7 to 10 are all on it.
- Whether the study site's practice exam gives different questions each time is not checked. Six sittings assume it does.
- Each practice exam is split in two. The real exam is the first 2-hour sitting.
- Decision 020's plan is kept at `artefacts/2026-11-26-schedule-27-march-exam.json`, with its script beside it.
