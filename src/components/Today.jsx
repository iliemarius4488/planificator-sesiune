import { todayTopics } from '../lib/plan.js'

export default function Today({ exams, today, onToggle }) {
  const items = exams.flatMap((exam) => todayTopics(exam, today).map((topic) => ({ exam, topic })))
  const done = items.filter((i) => i.topic.doneOn).length

  return (
    <section className="card">
      <h2>Ce înveți azi</h2>
      {items.length === 0 ? (
        <p className="muted">Nimic programat. Adaugă un examen sau bucură-te de pauză.</p>
      ) : (
        <>
          <p className="muted">{done} din {items.length} bifate</p>
          <ul>
            {items.map(({ exam, topic }) => (
              <li key={topic.id}>
                <label className="check">
                  <input type="checkbox" checked={!!topic.doneOn} onChange={() => onToggle(exam.id, topic.id)} />
                  <span>{topic.name}</span>
                  <em style={{ '--c': exam.color }}>{exam.name}</em>
                </label>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
