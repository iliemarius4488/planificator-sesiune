// Logica planificatorului: funcții pure, fără React, ușor de testat.

// Datele sunt păstrate ca text 'AAAA-LL-ZZ', în ora locală.
export function toKey(date = new Date()) {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

function toUtc(key) {
  const [y, m, d] = key.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

export function daysBetween(from, to) {
  return Math.round((toUtc(to) - toUtc(from)) / 86400000)
}

export function addDays(key, n) {
  return new Date(toUtc(key) + n * 86400000).toISOString().slice(0, 10)
}

export function progress(exam) {
  if (exam.topics.length === 0) return 0
  const done = exam.topics.filter((t) => t.doneOn).length
  return Math.round((done / exam.topics.length) * 100)
}

// Ce ai de învățat azi la un examen.
// Împărțim ce era nefăcut la începutul zilei la numărul de zile rămase
// (ziua examenului nu se pune). Ce bifezi azi rămâne în listă.
export function todayTopics(exam, today) {
  const daysLeft = daysBetween(today, exam.date)
  if (daysLeft < 0) return []
  const doneToday = exam.topics.filter((t) => t.doneOn === today)
  const open = exam.topics.filter((t) => !t.doneOn)
  const quota = Math.ceil((open.length + doneToday.length) / Math.max(daysLeft, 1))
  return [...doneToday, ...open.slice(0, Math.max(quota - doneToday.length, 0))]
}

// Câte capitole revin fiecărei zile, pentru următoarele `days` zile.
export function forecast(exams, today, days = 14) {
  const rows = Array.from({ length: days }, (_, i) => ({ date: addDays(today, i) }))
  for (const exam of exams) {
    const daysLeft = daysBetween(today, exam.date)
    if (daysLeft < 0) continue
    const todayList = todayTopics(exam, today)
    let remaining = exam.topics.filter((t) => !t.doneOn).length
    remaining -= todayList.filter((t) => !t.doneOn).length
    const studyDays = Math.max(daysLeft, 1)
    for (let i = 0; i < Math.min(studyDays, days); i++) {
      let load = todayList.length
      if (i > 0) {
        load = Math.ceil(remaining / (studyDays - i))
        remaining -= load
      }
      rows[i][exam.id] = load
    }
  }
  return rows
}
