import { useState } from 'react'

const INITIAL = { name: '', email: '', phone: '', age: '', studentId: '', course: '', year: '1st' }

function validate(data) {
  const errors = {}
  if (!data.name.trim()) errors.name = 'Name is required'
  if (!data.email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email format'
  if (!data.phone.trim()) errors.phone = 'Phone number is required'
  else if (!/^\d{10}$/.test(data.phone.replace(/[\s\-]/g, ''))) errors.phone = 'Enter a valid 10-digit number'
  if (!data.age.trim()) errors.age = 'Age is required'
  else if (isNaN(data.age) || +data.age < 15 || +data.age > 60) errors.age = 'Age must be between 15 and 60'
  if (!data.studentId.trim()) errors.studentId = 'Student ID is required'
  if (!data.course) errors.course = 'Please select a course'
  return errors
}

export default function RegistrationForm({ student, courses, onSubmit, onClose }) {
  const [form, setForm] = useState(student ? {
    name: student.name,
    email: student.email,
    phone: student.phone,
    age: student.age,
    studentId: student.studentId,
    course: student.course,
    year: student.year,
  } : INITIAL)
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    onSubmit({ ...form, name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), studentId: form.studentId.trim() })
  }

  return (
    <div className="form-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="form-modal">
        <div className="form-header">
          <h2>{student ? 'Edit Student' : 'Register New Student'}</h2>
          <button className="form-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        </div>
        <form className="form-body" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name <span className="required">*</span></label>
              <input className={`form-input ${errors.name ? 'error' : ''}`} name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
              {errors.name && <div className="form-error">{errors.name}</div>}
            </div>
            <div className="form-group">
              <label>Student ID <span className="required">*</span></label>
              <input className={`form-input ${errors.studentId ? 'error' : ''}`} name="studentId" value={form.studentId} onChange={handleChange} placeholder="STU2024001" />
              {errors.studentId && <div className="form-error">{errors.studentId}</div>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email <span className="required">*</span></label>
              <input className={`form-input ${errors.email ? 'error' : ''}`} name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
              {errors.email && <div className="form-error">{errors.email}</div>}
            </div>
            <div className="form-group">
              <label>Phone <span className="required">*</span></label>
              <input className={`form-input ${errors.phone ? 'error' : ''}`} name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" />
              {errors.phone && <div className="form-error">{errors.phone}</div>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Age <span className="required">*</span></label>
              <input className={`form-input ${errors.age ? 'error' : ''}`} name="age" value={form.age} onChange={handleChange} placeholder="20" />
              {errors.age && <div className="form-error">{errors.age}</div>}
            </div>
            <div className="form-group">
              <label>Year</label>
              <select className="form-input" name="year" value={form.year} onChange={handleChange}>
                <option value="1st">1st Year</option>
                <option value="2nd">2nd Year</option>
                <option value="3rd">3rd Year</option>
                <option value="4th">4th Year</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Course <span className="required">*</span></label>
            <select className={`form-input ${errors.course ? 'error' : ''}`} name="course" value={form.course} onChange={handleChange}>
              <option value="">Select a course</option>
              {courses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.course && <div className="form-error">{errors.course}</div>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{student ? 'Save Changes' : 'Register Student'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
