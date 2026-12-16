import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { forecast } from '../lib/plan.js'

export default function Charts({ exams, today }) {
  const data = forecast(exams, today)
  const tooltip = { background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 8 }

  return (
    <section className="card">
      <h2>Încărcarea în următoarele 14 zile</h2>
      <p className="muted">Capitole pe zi, dacă respecți planul.</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ left: -24 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="date" tickFormatter={(d) => d.slice(8)} stroke="var(--muted)" />
          <YAxis allowDecimals={false} stroke="var(--muted)" />
          <Tooltip contentStyle={tooltip} cursor={{ fill: 'var(--line)' }}
            labelFormatter={(d) => d.split('-').reverse().join('.')} />
          <Legend />
          {exams.map((e) => (
            <Bar key={e.id} dataKey={e.id} name={e.name} fill={e.color} stackId="load" />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </section>
  )
}
