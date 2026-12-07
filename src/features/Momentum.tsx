import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { DrawnTick, Peek, stillMotion, useCountUp } from '../components/Delight'
import { Head } from '../components/Head'
import { Sheet } from '../components/Sheet'
import type { Effort, SessionMark } from '../data/events'
import { logEffort, setSession, useStudy } from '../data/store'
import { readRaw, writeRaw } from '../lib/storage'
import { dayKey, duration, longDay, mondayOf, parseDay } from '../lib/dates'
import { EXAM_DAY, FIRST_DAY, LAST_DAY, hasWork, isBuild, isExam, isLesson, isOptional, sessionOn, startsWithCards, type Session } from '../lib/schedule'
import { useNow } from '../lib/useNow'
import { howTo, type HowTo } from '../lib/howTo'

/* Momentum: today first, with today's job from the study plan (Done or
 * Missed) and one-tap time. Then this week as seven dots, green where study
 * was logged and washed where study is planned. Every other week waits
 * behind a button. Any past day opens a small sheet to fill in or change.
 * Missed days are not moved anywhere, as the plan says. A day marked
 * missed shows as a light red box until Caught up turns it green (Jason,
 * 26 October 2026). Days with nothing logged are plain: no streaks. */

const ADD = [15, 30, 60]
const SET = [15, 30, 60, 120]
const short = (m: number) => duration(m).replace(' minutes', ' min').replace(' minute', ' min')

/** "21 October at 10:42", from a record's ISO time. */
const savedAt = (iso: string) => {
  const d = new Date(iso)
  return `${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} at ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`
}
/** "Thursday 5 November" */
const dayName = (k: string) => parseDay(k).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '')

/** How long the day is, in the plan's own terms. */
function length(s: Session) {
  switch (s.kind) {
    case 'Long block':
      return '2 hours'
    case 'Half-day':
      return 'Half a day, about 3½ hours'
    case 'Full day':
      return 'Full day off work'
    case 'Optional':
      return `Optional, ${duration(s.minutes)}`
    default:
      return duration(s.minutes)
  }
}

export function Momentum() {
  const { state } = useStudy()
  const now = useNow()
  const today = dayKey(now)
  const entry = state.effort[today]
  const [editing, setEditing] = useState<string | null>(null)
  const [undo, setUndo] = useState<{ minutes: number; note: string; added: number } | null>(null)
  const [all, setAll] = useState(false)
  const [reading, setReading] = useState<string | null>(null)
  // A day ahead opens its plan; today and earlier days open the day sheet.
  const pick = (k: string) => (k > today ? setReading(k) : setEditing(k))
  const marks = state.sessions ?? {}
  const session = sessionOn(today)
  // A missed day needs no time.
  const noTime = marks[today] === 'missed' || marks[today] === 'caught'

  // Rewards (src/components/Delight.tsx): each is a key that plays its
  // animation once when it changes.
  const todayRef = useRef<HTMLElement>(null)
  const [wash, setWash] = useState<{ id: number; x: number; y: number } | null>(null)
  const [fresh, setFresh] = useState<{ k: string; id: number } | null>(null)
  const [peek, setPeek] = useState<number | null>(null)
  const [wave, setWave] = useState<number | null>(null)
  const shown = useCountUp(entry?.minutes ?? 0)

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = mondayOf(now)
    d.setDate(d.getDate() + i)
    return dayKey(d)
  })
  const weekMinutes = week.reduce((t, k) => t + (state.effort[k]?.minutes ?? 0), 0)

  /** A day marked done: the card's wash, Shortbread's peek, and the week's
   * ripple the first time it completes every study day in its week. */
  const celebrateDone = (day: string, from?: DOMRect) => {
    const id = Date.now()
    const card = todayRef.current?.getBoundingClientRect()
    if (from && card) setWash({ id, x: from.left + from.width / 2 - card.left, y: from.top + from.height / 2 - card.top })
    if (!stillMotion()) setPeek(id)
    const monday = dayKey(mondayOf(parseDay(day)))
    const after = { ...marks, [day]: 'done' as const }
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = parseDay(monday)
      d.setDate(d.getDate() + i)
      return sessionOn(dayKey(d))
    })
    const owed = days.filter((d) => hasWork(d) && !isOptional(d))
    const key = `cca-prep.week-done.${monday}`
    if (owed.length && owed.every((d) => after[d!.day] === 'done' || after[d!.day] === 'caught') && !readRaw(key, 'week ripple')) {
      writeRaw(key, '1', 'week ripple')
      if (monday === week[0]) setWave(id)
    }
  }

  const add = (m: number) => {
    setUndo({ minutes: entry?.minutes ?? 0, note: entry?.note ?? '', added: m })
    logEffort(today, Math.min(1440, (entry?.minutes ?? 0) + m), entry?.note ?? '')
    setFresh({ k: today, id: Date.now() })
  }

  return (
    <main id="main" className="wrap">
      <Head title="Momentum" line="Any amount counts." />

      <div className="mo-top">
        <section ref={todayRef} className="card today" data-studied={entry ? true : undefined} aria-labelledby="today">
          {wash && <span key={wash.id} className="today__wash" style={{ left: wash.x, top: wash.y }} aria-hidden="true" />}
          <p className="eyebrow" id="today">
            Today
          </p>
          {session && hasWork(session) && (
            <TodaySession
              s={session}
              mark={marks[today]}
              entry={entry}
              onRead={() => setReading(today)}
              onDone={(from) => {
                celebrateDone(today, from)
                setFresh({ k: today, id: Date.now() })
              }}
            />
          )}
          {session && !hasWork(session) && (
            <div className="session">
              <p className="session__week">{session.week}</p>
              <h2 className="session__focus">{session.title}</h2>
              <p className="session__start">{session.task}</p>
            </div>
          )}
          {!noTime && <p className="today__n">{entry ? short(shown || entry.minutes) : 'Nothing logged yet'}</p>}
          {!noTime && entry?.note && <p className="today__note">“{entry.note}”</p>}
          {!noTime && (
            <div className="row">
              {ADD.map((m) => (
                <button key={m} type="button" className="pill" onClick={() => add(m)}>
                  + {short(m)}
                </button>
              ))}
            </div>
          )}
          <p className="today__foot" role="status" hidden={noTime}>
            {undo ? (
              <>
                Added {short(undo.added)}.{' '}
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    logEffort(today, undo.minutes, undo.note)
                    setUndo(null)
                  }}
                >
                  Undo
                </button>
              </>
            ) : (
              <button type="button" className="link small" onClick={() => setEditing(today)}>
                {entry ? 'Change time or add a note' : 'Enter a different time'}
              </button>
            )}
          </p>
        </section>

        <section className="card weekcard" aria-labelledby="week">
          <div className="block__head">
            <h2 className="h3" id="week">
              This week
            </h2>
            {weekMinutes > 0 && <p className="muted small">{duration(weekMinutes)}</p>}
          </div>
          {/* The phase the week starts in, without the day's own number. */}
          {sessionOn(week[0])?.week && <p className="muted small weekcard__name">{sessionOn(week[0])!.week.replace(/^Day \d+ of \d+ · /, '')}</p>}
          <ul className="week" key={wave ?? 'week'} data-wave={wave ? true : undefined}>
            {week.map((k) => (
              <li key={k}>
                <DayDot
                  k={k}
                  e={state.effort[k]}
                  s={sessionOn(k)}
                  mark={marks[k]}
                  today={today}
                  disabled={k > today}
                  onPick={pick}
                  fresh={fresh?.k === k ? fresh.id : undefined}
                />
                <span className="week__wd" aria-hidden="true">
                  {parseDay(k).toLocaleDateString('en-GB', { weekday: 'narrow' })}
                </span>
              </li>
            ))}
          </ul>
          <button type="button" className="link small" aria-expanded={all} onClick={() => setAll((a) => !a)}>
            {all ? 'Hide other weeks' : 'Show every week of the plan'}
          </button>
        </section>
      </div>
      {all && <Months effort={state.effort} marks={marks} today={today} onPick={pick} />}

      {editing && (
        <DaySheet
          key={editing}
          day={editing}
          entry={state.effort[editing]}
          s={sessionOn(editing)}
          mark={marks[editing]}
          onRead={() => setReading(editing)}
          onDone={() => celebrateDone(editing)}
          onClose={() => setEditing(null)}
        />
      )}
      {peek && <Peek id={peek} onDone={() => setPeek(null)} />}
      {reading && sessionOn(reading) && <SessionSheet s={sessionOn(reading)!} onClose={() => setReading(null)} />}
    </main>
  )
}

function DayDot({
  k,
  e,
  s,
  mark,
  today,
  disabled,
  onPick,
  small,
  fresh,
}: {
  k: string
  e?: Effort
  s?: Session
  mark?: SessionMark
  today: string
  disabled?: boolean
  onPick: (k: string) => void
  small?: boolean
  /** Changes when time was just logged: the dot fills up and ripples. */
  fresh?: number
}) {
  const work = hasWork(s) && !mark
  // An optional day skipped is not a miss, so it stays plain.
  const missed = mark === 'missed' && !isOptional(s)
  const ahead = !!s && k >= today && (work || s.kind === 'Exam')
  const label =
    `${longDay(k)}${e ? `, ${duration(e.minutes)}` : ''}${k === today ? ', today' : ''}` +
    (work ? `, planned: ${s!.title}, ${length(s!)}` : '') +
    (s && !hasWork(s) && s.kind !== 'Exam' ? `, ${s.title.toLowerCase()}` : '') +
    (missed ? ', missed' : '') +
    (mark === 'caught' ? ', caught up' : '') +
    (isExam(s) ? ', exam day' : '')
  return (
    <span className="dotcell" data-col={(parseDay(k).getDay() + 6) % 7}>
      <button
        key={fresh ?? 'dot'}
        type="button"
        className={small ? 'dot dot--small' : 'dot'}
        data-fresh={fresh ? true : undefined}
        data-studied={e || mark === 'caught' ? true : undefined}
        data-missed={missed || undefined}
        data-today={k === today || undefined}
        data-exam={isExam(s) || undefined}
        data-planned={work || undefined}
        // Days before the plan starts are blank, like days off (Jason, 7 December 2026).
        data-before={(k < FIRST_DAY && !e) || undefined}
        data-long={(work && s!.minutes >= 120) || undefined}
        // A planned day ahead opens its plan; other days ahead have nothing to open.
        disabled={disabled && !ahead}
        aria-label={label}
        onClick={() => onPick(k)}
      >
        {parseDay(k).getDate()}
      </button>
      {ahead && <SessionPop s={s!} />}
      {fresh && <span key={`r${fresh}`} className="dot-ripple" aria-hidden="true" />}
    </span>
  )
}

/* The popped day, borrowed from sanctum's calendar: on hover or focus a card
 * lifts off the page over a planned day ahead and shows what the day holds.
 * Hidden from assistive tech, which has the same facts in the label. */
function SessionPop({ s }: { s: Session }) {
  return (
    <span className="pop" aria-hidden="true">
      <span className="pop__day">
        {parseDay(s.day).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}, {length(s).toLowerCase()}
      </span>
      <span className="pop__focus">{s.title}</span>
      <span className="pop__start">{s.week}</span>
    </span>
  )
}

function Months({
  effort,
  marks,
  today,
  onPick,
}: {
  effort: Record<string, Effort>
  marks: Record<string, SessionMark>
  today: string
  onPick: (k: string) => void
}) {
  // The calendar covers the plan only: December 2026 to March 2027.
  const start = parseDay(FIRST_DAY)
  const end = parseDay(LAST_DAY)
  const months: Date[] = []
  for (let d = new Date(start.getFullYear(), start.getMonth(), 1); d <= end; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) months.push(d)

  return (
    <div className="months reveal">
      {months.map((m) => {
        const label = m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
        const blanks = (m.getDay() + 6) % 7
        const count = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()
        return (
          <section key={label} aria-label={label} className="month">
            <h3 className="month__name">{label}</h3>
            <div className="month__grid">
              {Array.from({ length: blanks }, (_, i) => (
                <span key={`b${i}`} />
              ))}
              {Array.from({ length: count }, (_, i) => {
                const k = dayKey(new Date(m.getFullYear(), m.getMonth(), i + 1))
                return <DayDot key={k} k={k} e={effort[k]} s={sessionOn(k)} mark={marks[k]} today={today} disabled={k > today} onPick={onPick} small />
              })}
            </div>
          </section>
        )
      })}
      <p className="muted small">
        {[
          ['green', 'Study logged or caught up'],
          ['missed', 'Missed'],
          ['planned', 'Study planned'],
          ['long', 'Long session: 2 hours or more'],
          ...(EXAM_DAY ? [['exam', 'Exam day']] : []),
        ].map(([k, text]) => (
          <span key={k} className="legend">
            <span className={`key key--${k}`} aria-hidden="true" /> {text}
          </span>
        ))}
      </p>
      <DecisionPoint />
    </div>
  )
}

/* The plan ends on a choice, not an exam (Jason, 7 December 2026: "have a
 * section called 'decision point' with my 3 options", "below the calendar"). */
function DecisionPoint() {
  const day = parseDay(LAST_DAY).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <section className="decision" aria-labelledby="decision-title">
      <h3 className="month__name" id="decision-title">
        Decision point
      </h3>
      <p className="decision__when">{day}. Look at your five practice exam scores, then pick one.</p>
      <ol className="decision__list">
        <li>
          <strong>Take the exam.</strong> Book the first date you can get.
        </li>
        <li>
          <strong>Two more months on weak areas.</strong> Study your lowest sections, then decide again.
        </li>
        <li>
          <strong>Six more months of deep practice.</strong> Build much more by hand, then decide again.
        </li>
      </ol>
    </section>
  )
}

function DaySheet({
  day,
  entry,
  s,
  mark,
  onRead,
  onDone,
  onClose,
}: {
  day: string
  entry?: Effort
  s?: Session
  mark?: SessionMark
  onRead: () => void
  /** Called when the day is marked done here. */
  onDone: () => void
  onClose: () => void
}) {
  const [minutes, setMinutes] = useState(entry ? String(entry.minutes) : '')
  const [note, setNote] = useState(entry?.note ?? '')
  // A saved note shows as saved text; the box only opens to add or edit one.
  const [showNote, setShowNote] = useState(false)
  const [error, setError] = useState('')

  const save = () => {
    const m = Number(minutes.trim())
    if (!minutes.trim() || !Number.isInteger(m) || m < 1 || m > 1440) {
      setError('Enter whole minutes, from 1 to 1,440.')
      return
    }
    logEffort(day, m, note.trim())
    onClose()
  }

  return (
    <Sheet label={longDay(day)} onClose={onClose}>
      <h2 className="h2">{longDay(day)}</h2>
      {s && (hasWork(s) || mark) && (
        <div className="dayplan">
          <p className="dayplan__what">
            Planned: {s.title}, {length(s).toLowerCase()}.{' '}
            <button type="button" className="link small" onClick={onRead}>
              See the plan
            </button>
          </p>
          <div className="row" role="group" aria-label="Planned study">
            {(['done', 'missed', 'none'] as const).map((st) => (
              <button
                key={st}
                type="button"
                className="pill"
                aria-pressed={(mark ?? 'none') === st}
                onClick={() => {
                  if (st === 'done' && mark !== 'done') onDone()
                  setSession(day, st)
                  if (st === 'done' && !minutes) setMinutes(String(s.minutes))
                }}
              >
                {st === 'done' ? 'Done' : st === 'missed' ? 'Missed' : 'Not marked'}
              </button>
            ))}
          </div>
          {mark === 'missed' && !isOptional(s) && <CaughtUp onCaught={() => setSession(day, 'caught')} />}
          {mark === 'caught' && (
            <p className="session__status">
              <span className="session__done">
                <DrawnTick /> Caught up.
              </span>{' '}
              <button type="button" className="link" onClick={() => setSession(day, 'missed')}>
                Take back
              </button>
            </p>
          )}
        </div>
      )}
      {/* A missed day needs no time. */}
      {mark !== 'missed' && mark !== 'caught' && (
        <form
          className="dayform"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            save()
          }}
        >
          <label className="field__label" htmlFor="minutes">
            Minutes studied
          </label>
          {error && (
            <p className="field__error" id="minutes-error" role="alert">
              {error}
            </p>
          )}
          <div className="row">
            <input
              id="minutes"
              className="input input--short"
              inputMode="numeric"
              autoComplete="off"
              value={minutes}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'minutes-error' : undefined}
              onChange={(e) => setMinutes(e.target.value)}
            />
            {SET.map((m) => (
              <button key={m} type="button" className="pill" aria-pressed={minutes === String(m)} onClick={() => setMinutes(String(m))}>
                {short(m)}
              </button>
            ))}
          </div>

          {showNote ? (
            <>
              <label className="field__label" htmlFor="note">
                Note
              </label>
              <textarea id="note" className="input" rows={4} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
            </>
          ) : entry?.note ? (
            <>
              <p className="field__label">Note</p>
              <p className="savednote">{entry.note}</p>
              <p className="savednote__meta">
                Saved {savedAt(entry.at)}.{' '}
                <button type="button" className="link small" onClick={() => setShowNote(true)}>
                  Edit note
                </button>
              </p>
            </>
          ) : (
            <button type="button" className="link small" onClick={() => setShowNote(true)}>
              Add a note
            </button>
          )}

          <div className="row row--end">
            {entry && (
              <button
                type="button"
                className="link small"
                onClick={() => {
                  logEffort(day, 0, '')
                  onClose()
                }}
              >
                Clear this day
              </button>
            )}
            <button type="submit" className="btn">
              Save
            </button>
          </div>
        </form>
      )}
    </Sheet>
  )
}

/** The study site's pages for the day, opened in a new tab. */
function SiteLinks({ s }: { s: Pick<Session, 'links'> }) {
  if (!s.links.length) return null
  return (
    <div className="row sitelinks">
      {s.links.map((l) => (
        <a key={l.href} className="pill pill--link" href={l.href} target="_blank" rel="noreferrer">
          {l.label}
          <span className="visually-hidden"> (opens in a new tab)</span>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M6 3h7v7M13 3L4 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      ))}
    </div>
  )
}

/** Text with `backticks` round anything to type, shown in the code font. */
function withCode(text: string) {
  return text.split('`').map((part, i) => (i % 2 ? <code key={i} className="howto__type">{part}</code> : part))
}

/** A day's step-by-step help: what it is for, numbered steps, text to copy,
 * and how to tell it is finished. */
function HowToSteps({ h }: { h: HowTo }) {
  return (
    <div className="howto">
      <p className="howto__about">{h.about}</p>
      <ol className="howto__steps">
        {/* Two jobs in one day can share a step's words, so the place is the key. */}
        {h.steps.map((step, i) => (
          <li key={i}>{withCode(step)}</li>
        ))}
      </ol>
      {h.code && (
        <>
          <div className="howto__copyrow">
            <p className="howto__label">Copy this</p>
            <CopyButton text={h.code} />
          </div>
          <pre className="howto__code">
            <code>{h.code}</code>
          </pre>
        </>
      )}
      <p className="howto__done">
        <strong>You have finished when</strong> {h.done.charAt(0).toLowerCase() + h.done.slice(1)}
      </p>
      {h.links && <SiteLinks s={{ links: h.links }} />}
    </div>
  )
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="link small"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        })
      }}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

/** The pop-out: a day's steps over the page. */
function HowToSheet({ s, h, onClose }: { s: Session; h: HowTo; onClose: () => void }) {
  return (
    <Sheet label={`How to do it: ${s.title}`} wide onClose={onClose}>
      <p className="eyebrow">Step by step</p>
      <h2 className="h2">{s.title}</h2>
      <HowToSteps h={h} />
    </Sheet>
  )
}

/** Today's job from the plan, then Done or Missed. */
function TodaySession({
  s,
  mark,
  entry,
  onRead,
  onDone,
}: {
  s: Session
  mark?: SessionMark
  entry?: Effort
  onRead: () => void
  /** Called with the Done button's place, for the card's wash. */
  onDone: (from: DOMRect) => void
}) {
  const today = s.day
  // Time logged before Done, so taking Done back can restore it.
  const [before, setBefore] = useState<Effort | null | undefined>(undefined)
  const help = howTo(s)
  const [helping, setHelping] = useState(false)

  const done = (from: DOMRect) => {
    onDone(from)
    setBefore(entry ?? null)
    if ((entry?.minutes ?? 0) < s.minutes) logEffort(today, s.minutes, entry?.note ?? '')
    setSession(today, 'done')
  }
  const takeBack = () => {
    if (before !== undefined && mark === 'done') logEffort(today, before?.minutes ?? 0, before?.note ?? '')
    setBefore(undefined)
    setSession(today, 'none')
  }

  return (
    <div className="session">
      <p className="session__week">{s.week}</p>
      <h2 className="session__focus">{s.title}</h2>
      <p className="session__meta">
        {length(s)}
        {startsWithCards(s) && '. Start with 5 minutes of flashcards'}
      </p>
      {mark === 'missed' && !isOptional(s) ? (
        <div className="session__status" role="status">
          <p className="session__missed">Missed.</p>
          <div className="row">
            <CaughtUp onCaught={() => setSession(today, 'caught')} />
            <button type="button" className="link" onClick={takeBack}>
              Take back
            </button>
          </div>
        </div>
      ) : mark ? (
        <p className="session__status" role="status">
          {mark === 'done' || mark === 'caught' ? (
            <span className="session__done">
              <DrawnTick /> {mark === 'done' ? 'Done.' : 'Caught up.'}
            </span>
          ) : (
            'Skipped. It was optional.'
          )}{' '}
          <button type="button" className="link" onClick={mark === 'caught' ? () => setSession(today, 'missed') : takeBack}>
            Take back
          </button>
        </p>
      ) : (
        <>
          {s.task && <p className="session__start">{s.task}</p>}
          <SiteLinks s={s} />
          {help && (
            <div className="row sitelinks">
              <button type="button" className="pill" onClick={() => setHelping(true)}>
                Show me how, step by step
              </button>
            </div>
          )}
          {help && helping && <HowToSheet s={s} h={help} onClose={() => setHelping(false)} />}
          <div className="row">
            <button type="button" className="btn" onClick={(e) => done(e.currentTarget.getBoundingClientRect())}>
              Done
            </button>
            <button type="button" className="btn btn--soft" onClick={() => setSession(today, 'missed')}>
              Missed
            </button>
            <button type="button" className="link small" onClick={onRead}>
              See all of today's plan
            </button>
          </div>
        </>
      )}
    </div>
  )
}

/** For a missed day done later. The button flashes to green, then the day
 * is marked caught up. */
function CaughtUp({ onCaught }: { onCaught: () => void }) {
  const [flash, setFlash] = useState(false)
  return (
    <button
      type="button"
      className="btn caughtup"
      data-flash={flash || undefined}
      disabled={flash}
      onClick={() => {
        if (stillMotion()) return onCaught()
        setFlash(true)
        setTimeout(onCaught, 700)
      }}
    >
      Caught up
    </button>
  )
}

/** Everything the plan says about one day, with the plan's standing rules
 * that apply to it. */
function SessionSheet({ s, onClose }: { s: Session; onClose: () => void }) {
  const help = howTo(s)
  const rows: [string, React.ReactNode][] = [
    ['First', startsWithCards(s) ? '5 minutes of flashcards.' : ''],
    ['What to do', s.task || s.title],
    [
      'Exam topics',
      s.units.length
        ? s.units.map((u, i) => (
            <span key={u}>
              {i > 0 && ', '}
              <Link className="link" to={`/?unit=${u}`}>
                {u}
              </Link>
            </span>
          ))
        : '',
    ],
    [
      'How to do a lesson',
      isLesson(s)
        ? 'A lesson has three half-hour jobs: read it, build it, test it. Today is the first two. Read the lesson once, properly, and do its quick quiz (Concept Check). Stop at 30 minutes, then build. Tomorrow starts with the test, its common-mistakes box (Exam Traps) and its practice question.'
        : '',
    ],
    ['Afterwards', isBuild(s) ? 'Write three sentences in Notes about what surprised you. It takes two minutes.' : ''],
  ]
  return (
    <Sheet label={s.title} wide onClose={onClose}>
      <h2 className="h2">{s.title}</h2>
      <p className="sheet__lead">
        {dayName(s.day)}. {s.week}. {length(s)}.
      </p>
      <SiteLinks s={s} />
      <dl className="plan">
        {rows
          .filter(([, text]) => text)
          .map(([title, text]) => (
            <div key={title} className="plan__row">
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
      </dl>
      {help && (
        <>
          <h3 className="h3 howto__head">Step by step</h3>
          <HowToSteps h={help} />
        </>
      )}
    </Sheet>
  )
}
