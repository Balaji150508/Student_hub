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

export default function StudentProfile({ student, onClose, onEdit }) {
  const registered = new Date(student.registeredAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  })

  return (
    <div className="form-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="form-modal profile-modal">
        <div className="profile-hero">
          <div className="profile-avatar" style={{ background: getColor(student.name) }}>
            {getInitials(student.name)}
          </div>
          <div className="profile-name">{student.name}</div>
          <div className="profile-sid">{student.studentId}</div>
          <div className="profile-tags">
            <span className="tag tag-course">{student.course}</span>
            <span className="tag tag-year">{student.year} Year</span>
          </div>
        </div>

        <div className="profile-body">
          <div className="profile-section">
            <div className="profile-section-title">Contact Information</div>
            <div className="profile-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              <span className="profile-row-label">Email</span>
              <span className="profile-row-value">{student.email}</span>
            </div>
            <div className="profile-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              <span className="profile-row-label">Phone</span>
              <span className="profile-row-value">{student.phone}</span>
            </div>
          </div>

          <div className="profile-section">
            <div className="profile-section-title">Academic Details</div>
            <div className="profile-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              <span className="profile-row-label">Age</span>
              <span className="profile-row-value">{student.age} years</span>
            </div>
            <div className="profile-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
              <span className="profile-row-label">Course</span>
              <span className="profile-row-value">{student.course}</span>
            </div>
            <div className="profile-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
              <span className="profile-row-label">Registered</span>
              <span className="profile-row-value">{registered}</span>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={() => { onClose(); onEdit(student); }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
            Edit Student
          </button>
        </div>
      </div>
    </div>
  )
}
