import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addDays, daysBetween, forecast, progress, todayTopics } from '../src/lib/plan.js'

const make = (n, date) => ({
  id: 'a',
  date,
  topics: Array.from({ length: n }, (_, i) => ({ id: i, name: `C${i + 1}`, doneOn: null })),
})

test('diferența de zile trece corect peste schimbarea orei și an', () => {
  assert.equal(daysBetween('2027-03-27', '2027-03-29'), 2)
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
})

test('împarte capitolele pe zilele rămase', () => {
  assert.equal(todayTopics(make(10, '2027-01-06'), '2027-01-01').length, 2)
})

test('un capitol bifat azi nu aduce altul în loc', () => {
  const exam = make(10, '2027-01-06')
  exam.topics[0].doneOn = '2027-01-01'
  const list = todayTopics(exam, '2027-01-01')
  assert.equal(list.length, 2)
  assert.equal(progress(exam), 10)
})

test('în ziua examenului rămâne tot ce nu e făcut, după examen nimic', () => {
  assert.equal(todayTopics(make(3, '2027-01-01'), '2027-01-01').length, 3)
  assert.equal(todayTopics(make(3, '2027-01-01'), '2027-01-02').length, 0)
})

test('prognoza acoperă toate capitolele', () => {
  const rows = forecast([make(11, '2027-01-05')], '2027-01-01')
  assert.equal(rows.reduce((s, r) => s + (r.a || 0), 0), 11)
})
