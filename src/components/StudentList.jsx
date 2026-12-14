import StudentCard from './StudentCard'

export default function StudentList({ students, searchQuery, onSearchChange, filterCourse, onFilterChange, courses, onView, onEdit, onDelete, onAddClick }) {
  return (
    <section>
      <div className="section-header">
        <h2 className="section-title">Students ({students.length})</h2>
        <div className="controls">
          <div className="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            <input type="text" placeholder="Search by name, email, ID..." value={searchQuery} onChange={e => onSearchChange(e.target.value)} />
          </div>
          <select className="filter-select" value={filterCourse} onChange={e => onFilterChange(e.target.value)}>
            <option value="All">All Courses</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" style={{ opacity: 0.5 }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="17" y1="11" x2="23" y2="11" />
            </svg>
          </div>
          <h3>No students found</h3>
          <p>{searchQuery || filterCourse !== 'All' ? 'Try adjusting your search or filter.' : 'Click "Add Student" to register your first student!'}</p>
          {!searchQuery && filterCourse === 'All' && (
            <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={onAddClick}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
              Add Student
            </button>
          )}
        </div>
      ) : (
        <div className="student-grid">
          {students.map((student, i) => (
            <StudentCard
              key={student.id}
              student={student}
              index={i}
              onView={() => onView(student)}
              onEdit={() => onEdit(student)}
              onDelete={() => onDelete(student)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
