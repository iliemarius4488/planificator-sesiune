import { useState } from 'react'
import { daysBetween, progress } from '../lib/plan.js'

function countdown(days) {
  if (days < 0) return 'trecut'
  if (days === 0) return 'azi'
  if (days === 1) return 'mâine'
  return days % 100 >= 1 && days % 100 <= 19 ? `în ${days} zile` : `în ${days} de zile`
}

export default function ExamCard({ exam, today, onToggle, onRemove }) {
  const [open, setOpen] = useState(false)
  const days = daysBetween(today, exam.date)
  const pct = progress(exam)

  return (
    <article className="card exam" style={{ '--c': exam.color }}>
      <header>
        <div>
          <h3>{exam.name}</h3>
          <small>{exam.date.split('-').reverse().join('.')}</small>
        </div>
        <span className={days >= 0 && days <= 3 ? 'badge urgent' : 'badge'}>{countdown(days)}</span>
      </header>
      <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <i style={{ width: `${pct}%` }} />
      </div>
      <footer>
        <span>{pct}% gata</span>
        <button onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Ascunde' : 'Capitole'}</button>
        <button onClick={() => confirm(`Ștergi examenul „${exam.name}”?`) && onRemove(exam.id)}>Șterge</button>
      </footer>
      {open && (
        <ul>
          {exam.topics.map((t) => (
            <li key={t.id}>
              <label className="check">
                <input type="checkbox" checked={!!t.doneOn} onChange={() => onToggle(exam.id, t.id)} />
                <span>{t.name}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
