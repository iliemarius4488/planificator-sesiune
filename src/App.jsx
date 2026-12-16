import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import Charts from './components/Charts.jsx'
import ExamCard from './components/ExamCard.jsx'
import ExamForm from './components/ExamForm.jsx'
import Today from './components/Today.jsx'
import { demoExams } from './lib/demo.js'
import { toKey, todayTopics } from './lib/plan.js'
import { useStored } from './lib/storage.js'

export default function App() {
  const [exams, setExams] = useStored('sesiune.examene', [])
  const [dark, setDark] = useStored('sesiune.dark', matchMedia('(prefers-color-scheme: dark)').matches)
  const [today, setToday] = useState(toKey)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  // dacă lași pagina deschisă peste noapte, planul trece la ziua nouă
  useEffect(() => {
    const timer = setInterval(() => setToday(toKey()), 60000)
    return () => clearInterval(timer)
  }, [])

  const sorted = [...exams].sort((a, b) => a.date.localeCompare(b.date))
  const planDone = (list) => {
    const items = list.flatMap((e) => todayTopics(e, today))
    return items.length > 0 && items.every((t) => t.doneOn)
  }

  function toggle(examId, topicId) {
    const next = exams.map((e) =>
      e.id !== examId ? e : {
        ...e,
        topics: e.topics.map((t) => (t.id === topicId ? { ...t, doneOn: t.doneOn ? null : today } : t)),
      },
    )
    if (!planDone(exams) && planDone(next)) {
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.7 }, disableForReducedMotion: true })
    }
    setExams(next)
  }

  const total = exams.reduce((s, e) => s + e.topics.length, 0)
  const done = exams.reduce((s, e) => s + e.topics.filter((t) => t.doneOn).length, 0)

  return (
    <div className="page">
      <header className="top">
        <div>
          <h1>📚 Planificator de sesiune</h1>
          <p className="muted">
            {total ? `${done} din ${total} capitole gata` : 'Spune-mi ce examene ai și îți fac planul.'}
          </p>
        </div>
        <button onClick={() => setDark(!dark)}>{dark ? '☀️ Luminos' : '🌙 Întunecat'}</button>
      </header>

      <main>
        <div className="column">
          <Today exams={sorted} today={today} onToggle={toggle} />
          <ExamForm today={today} index={exams.length} onAdd={(e) => setExams([...exams, e])} />
        </div>
        <div className="column">
          {exams.length === 0 ? (
            <section className="card empty">
              <p>Nu ai niciun examen încă.</p>
              <button className="primary" onClick={() => setExams(demoExams(today))}>Încarcă un exemplu</button>
            </section>
          ) : (
            <>
              <Charts exams={sorted} today={today} />
              <div className="grid">
                {sorted.map((e) => (
                  <ExamCard key={e.id} exam={e} today={today} onToggle={toggle}
                    onRemove={(id) => setExams(exams.filter((x) => x.id !== id))} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <footer className="muted">Datele rămân doar în browserul tău.</footer>
    </div>
  )
}
