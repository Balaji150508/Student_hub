import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import CourseChart from './components/CourseChart'
import RecentStudents from './components/RecentStudents'
import RegistrationForm from './components/RegistrationForm'
import StudentList from './components/StudentList'
import StudentProfile from './components/StudentProfile'
import DeleteModal from './components/DeleteModal'
import Toast from './components/Toast'

const STORAGE_KEY = 'studenthub_students'

function loadStudents() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

const COURSES = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'Electrical', 'Business', 'Other']

export default function App() {
  const [students, setStudents] = useState(loadStudents)
  const [showForm, setShowForm] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [viewingStudent, setViewingStudent] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCourse, setFilterCourse] = useState('All')
  const [toasts, setToasts] = useState([])
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    saveStudents(students)
  }, [students])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  function showToast(message, type = 'success') {
    const id = generateId()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }

  function handleAddStudent(data) {
    const student = {
      ...data,
      id: generateId(),
      registeredAt: new Date().toISOString(),
    }
    setStudents(prev => [student, ...prev])
    setShowForm(false)
    showToast(`${data.name} registered successfully!`)
  }

  function handleEditStudent(data) {
    setStudents(prev => prev.map(s => s.id === editingStudent.id ? { ...s, ...data } : s))
    setEditingStudent(null)
    setShowForm(false)
    showToast(`${data.name} updated successfully!`)
  }

  function handleDelete() {
    if (!deleteTarget) return
    const name = deleteTarget.name
    setStudents(prev => prev.filter(s => s.id !== deleteTarget.id))
    setDeleteTarget(null)
    showToast(`${name} removed successfully!`)
  }

  function openEdit(student) {
    setEditingStudent(student)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingStudent(null)
  }

  const filtered = students.filter(s => {
    const matchSearch = !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.course.toLowerCase().includes(searchQuery.toLowerCase())
    const matchCourse = filterCourse === 'All' || s.course === filterCourse
    return matchSearch && matchCourse
  })

  const usedCourses = [...new Set(students.map(s => s.course))].sort()

  return (
    <>
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(d => !d)}
        onAddClick={() => { setEditingStudent(null); setShowForm(true) }}
      />

      <div className="app-container">
        <Dashboard students={students} />

        {students.length > 0 && (
          <div className="widgets-row">
            <CourseChart students={students} />
            <RecentStudents students={students} onView={setViewingStudent} />
          </div>
        )}

        <StudentList
          students={filtered}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterCourse={filterCourse}
          onFilterChange={setFilterCourse}
          courses={usedCourses}
          onView={setViewingStudent}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
          onAddClick={() => { setEditingStudent(null); setShowForm(true) }}
        />
      </div>

      {showForm && (
        <RegistrationForm
          student={editingStudent}
          courses={COURSES}
          onSubmit={editingStudent ? handleEditStudent : handleAddStudent}
          onClose={closeForm}
        />
      )}

      {viewingStudent && (
        <StudentProfile
          student={viewingStudent}
          onClose={() => setViewingStudent(null)}
          onEdit={openEdit}
        />
      )}

      {deleteTarget && (
        <DeleteModal
          name={deleteTarget.name}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      <Toast toasts={toasts} />
    </>
  )
}
