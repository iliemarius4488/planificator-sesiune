import { addDays } from './plan.js'

const list = (n, done, today) =>
  Array.from({ length: n }, (_, i) => ({
    id: crypto.randomUUID(),
    name: `Capitolul ${i + 1}`,
    doneOn: i < done ? addDays(today, -1) : null,
  }))

export const demoExams = (today) => [
  { id: crypto.randomUUID(), name: 'Tehnologii Web', date: addDays(today, 9), color: '#6366f1', topics: list(8, 3, today) },
  { id: crypto.randomUUID(), name: 'Econometrie', date: addDays(today, 15), color: '#f59e0b', topics: list(12, 2, today) },
  { id: crypto.randomUUID(), name: 'Rețele de calculatoare', date: addDays(today, 21), color: '#10b981', topics: list(10, 1, today) },
]
