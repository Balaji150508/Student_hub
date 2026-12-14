import AnimatedNumber from './AnimatedNumber'

export default function Dashboard({ students }) {
  const total = students.length
  const courses = new Set(students.map(s => s.course)).size
  const thisMonth = students.filter(s => {
    const d = new Date(s.registeredAt)
    const now = new Date()
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).length
  const avgAge = total > 0
    ? Math.round(students.reduce((sum, s) => sum + (parseInt(s.age) || 0), 0) / total)
    : 0

  return (
    <section className="dashboard">
      <div className="stat-card">
        <div className="stat-icon stat-icon-purple">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
        </div>
        <div className="stat-info">
          <span className="stat-number"><AnimatedNumber value={total} /></span>
          <span className="stat-label">Total Students</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon stat-icon-blue">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
        </div>
        <div className="stat-info">
          <span className="stat-number"><AnimatedNumber value={courses} /></span>
          <span className="stat-label">Courses</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon stat-icon-green">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
        </div>
        <div className="stat-info">
          <span className="stat-number"><AnimatedNumber value={thisMonth} /></span>
          <span className="stat-label">This Month</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon stat-icon-yellow">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
        </div>
        <div className="stat-info">
          <span className="stat-number">{total > 0 ? <AnimatedNumber value={avgAge} /> : '—'}</span>
          <span className="stat-label">Avg Age</span>
        </div>
      </div>
    </section>
  )
}
