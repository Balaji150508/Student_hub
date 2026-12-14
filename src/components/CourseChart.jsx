const BAR_COLORS = [
  'linear-gradient(90deg, #7C3AED, #818CF8)',
  'linear-gradient(90deg, #3B82F6, #60A5FA)',
  'linear-gradient(90deg, #10B981, #34D399)',
  'linear-gradient(90deg, #F59E0B, #FBBF24)',
  'linear-gradient(90deg, #EF4444, #F87171)',
  'linear-gradient(90deg, #EC4899, #F472B6)',
  'linear-gradient(90deg, #06B6D4, #22D3EE)',
  'linear-gradient(90deg, #8B5CF6, #A78BFA)',
]

export default function CourseChart({ students }) {
  if (students.length === 0) return null

  const counts = {}
  students.forEach(s => { counts[s.course] = (counts[s.course] || 0) + 1 })

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
  const max = sorted[0]?.[1] || 1

  return (
    <div className="course-chart">
      <div className="course-chart-title">Course Distribution</div>
      <div className="course-bars">
        {sorted.map(([course, count], i) => (
          <div className="course-bar-row" key={course}>
            <span className="course-bar-label">{course}</span>
            <div className="course-bar-track">
              <div
                className="course-bar-fill"
                style={{
                  width: `${(count / max) * 100}%`,
                  background: BAR_COLORS[i % BAR_COLORS.length],
                }}
              />
            </div>
            <span className="course-bar-count">{count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
