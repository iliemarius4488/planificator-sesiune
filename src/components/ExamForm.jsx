import { useState } from 'react'

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#ec4899']

export default function ExamForm({ today, index, onAdd }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [count, setCount] = useState(8)
  const [names, setNames] = useState('')

  function submit(e) {
    e.preventDefault()
    const typed = names.split('\n').map((s) => s.trim()).filter(Boolean)
    const titles = typed.length ? typed : Array.from({ length: count }, (_, i) => `Capitolul ${i + 1}`)
    if (!name.trim()) return
    onAdd({
      id: crypto.randomUUID(),
      name: name.trim(),
      date,
      color: COLORS[index % COLORS.length],
      topics: titles.map((t) => ({ id: crypto.randomUUID(), name: t, doneOn: null })),
    })
    setName('')
    setDate('')
    setNames('')
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Adaugă un examen</h2>
      <label>
        Materia
        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="ex. Serii de timp" />
      </label>
      <div className="row">
        <label>
          Data examenului
          <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          Nr. capitole
          <input type="number" min="1" max="60" value={count} required disabled={names.trim() !== ''}
            onChange={(e) => setCount(e.target.value === '' ? '' : Number(e.target.value))} />
        </label>
      </div>
      <label>
        Numele capitolelor (opțional, unul pe linie)
        <textarea rows="3" value={names} onChange={(e) => setNames(e.target.value)} />
      </label>
      <button className="primary">Adaugă</button>
    </form>
  )
}
