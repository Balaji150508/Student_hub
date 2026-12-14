const AVATAR_COLORS = [
  'linear-gradient(135deg, #7C3AED, #4F46E5)',
  'linear-gradient(135deg, #3B82F6, #2563EB)',
  'linear-gradient(135deg, #10B981, #059669)',
  'linear-gradient(135deg, #F59E0B, #D97706)',
  'linear-gradient(135deg, #EF4444, #DC2626)',
  'linear-gradient(135deg, #EC4899, #DB2777)',
  'linear-gradient(135deg, #8B5CF6, #7C3AED)',
  'linear-gradient(135deg, #06B6D4, #0891B2)',
]

function getColor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2)
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function RecentStudents({ students, onView }) {
  if (students.length === 0) return null

  const recent = [...students]
    .sort((a, b) => new Date(b.registeredAt) - new Date(a.registeredAt))
    .slice(0, 5)

  return (
    <div className="recent-section">
      <div className="recent-title">Recently Registered</div>
      <div className="recent-list">
        {recent.map(s => (
          <div className="recent-item" key={s.id} onClick={() => onView(s)}>
            <div className="recent-avatar" style={{ background: getColor(s.name) }}>
              {getInitials(s.name)}
            </div>
            <div className="recent-info">
              <div className="recent-name">{s.name}</div>
              <div className="recent-meta">{timeAgo(s.registeredAt)}</div>
            </div>
            <span className="recent-tag">{s.course}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
