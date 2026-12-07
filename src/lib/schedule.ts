import SESSIONS from '../content/schedule.json'

/* The study schedule, written by scripts/build-plan.py (decision 016). The
 * site never changes it.
 *
 * The plan is a two-week rush through the whole course, 7 to 20 December
 * 2026, then 82 study days to 31 March 2027 (decision 022). The first 11 are
 * two-hour days over Christmas, with 24 to 26 December off. The other 72 are
 * one hour, from 4 January, not counting the February holiday and three rest
 * days a month. They study every lesson section by section, then the exam
 * guide's exercises, a second pass and a week pulling it together. 26 to 30 March is
 * one whole two-hour practice exam a day, and 31 March is the day to decide:
 * sit the exam, or study two more months. The calendar ends there and has no
 * exam day. Most other days hold two half-hour jobs. */

export type Session = {
  day: string
  /** "Daily" (reading, questions), "Practice" (hands-on), "Optional", "Off", "Exam".
   * Days before 9 November 2026 also use "Long block". */
  kind: string
  minutes: number
  /** "Day 12 of 82 · Step by step · Agents" */
  week: string
  /** The day's job in a line: "Lesson 1.1 Agentic Loops". */
  title: string
  /** The rest of the plan's words for the day. Can be empty. */
  task: string
  /** Lessons the day names, such as "1.1". */
  units: string[]
  /** Pages on the study site the day uses. */
  links: { label: string; href: string }[]
  /** The titles of the day's half-hour jobs, when the plan names them. */
  parts?: string[]
  /** On a two-hour day: the full words for each job. The card shows only their names. */
  jobs?: string[]
  /** On a sandbox day: that step, as the plan's sandbox table describes it. */
  build?: string
}

export const SCHEDULE = SESSIONS as Session[]

const BY_DAY = new Map(SCHEDULE.map((s) => [s.day, s]))

export const sessionOn = (day: string) => BY_DAY.get(day)

/** The exam: the plan's first day of kind "Exam". The plan has none while the exam is not booked. */
export const EXAM_DAY = SCHEDULE.find((s) => s.kind === 'Exam')?.day

/** The plan's first day. The Momentum calendar starts in its month. */
export const FIRST_DAY = SCHEDULE[0].day

/** The plan's last day. */
export const LAST_DAY = SCHEDULE[SCHEDULE.length - 1].day

export const isExam = (s?: Session) => s?.kind === 'Exam'

/** A day with study planned: Done and Missed apply to it. Optional days
 * (Christmas flashcards) can be marked but are never owed. */
export const hasWork = (s?: Session) => !!s && s.minutes > 0

export const isOptional = (s?: Session) => !s || s.kind === 'Optional' || s.minutes === 0

/** The day the flashcards are made; there are none to go through before it. */
const DECK_DAY = SCHEDULE.find((s) => [s.title, ...(s.parts ?? [])].some((t) => /flashcards/i.test(t)))?.day ?? '9999'

/** A first-time lesson day (not a re-read): the plan's way of working through a lesson applies. */
export const isLesson = (s: Session) => /^Lesson \d\.\d:/.test(s.title)

/** Question and revision days open with 5 minutes of flashcards, once they
 * exist. Lesson days and hands-on days keep the whole hour. */
export const startsWithCards = (s: Session) => s.day > DECK_DAY && s.kind === 'Daily' && !isLesson(s)

/** A hands-on day in the practice project. */
export const isBuild = (s: Session) => s.kind === 'Practice' || !!s.build || /practice project/i.test(`${s.title} ${s.task}`)
