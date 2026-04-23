const stats = [
  { label: "Today's sales", value: '₱4,320', hint: 'vs yesterday +12%' },
  { label: 'Items in stock', value: '842', hint: 'across 10 SKUs' },
  { label: 'Low stock alerts', value: '3', hint: 'review inventory' },
  { label: 'Open orders', value: '0', hint: 'all cleared' },
]

export function DashboardPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Dashboard</h1>
        <p className="page-lead">Overview of today’s store activity.</p>
      </header>
      <div className="stat-grid">
        {stats.map((s) => (
          <article key={s.label} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-hint">{s.hint}</div>
          </article>
        ))}
      </div>
    </div>
  )
}
