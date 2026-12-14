# StudentHub — Student Registration & Management App

A modern React.js application for registering and managing student records. Features a premium SaaS-style dashboard with search, filter, edit, delete, dark mode, and responsive design.

Built as part of the Skillinf Full Stack Web Development Internship (Week 2).

## Features

- **Student Registration** — Form with name, email, phone, age, student ID, course, and year
- **Form Validation** — Real-time validation with clear error messages
- **Student Cards** — Beautiful cards with avatar, details, and action buttons
- **Search** — Search by name, email, student ID, or course
- **Filter by Course** — Dropdown filter for quick course-based filtering
- **Edit Students** — Update any student's information
- **Delete with Confirmation** — Safe deletion with confirmation dialog
- **Dashboard Statistics** — Total students, courses, monthly registrations, average age
- **Dark Mode** — Toggle with persistent preference
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Data Persistence** — All data saved in localStorage

## Technology Stack

| Technology | Purpose |
|-----------|---------|
| React.js | UI framework (components, props, state) |
| Vite | Build tool and dev server |
| CSS3 | Custom styling (no UI libraries) |
| localStorage | Client-side data persistence |

## Project Structure

```
student-manager/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── Dashboard.jsx       # Statistics cards
│   │   ├── RegistrationForm.jsx # Add/Edit form with validation
│   │   ├── StudentList.jsx     # Student grid with search & filter
│   │   ├── StudentCard.jsx     # Individual student card
│   │   ├── DeleteModal.jsx     # Delete confirmation dialog
│   │   └── Toast.jsx           # Notification toasts
│   ├── App.jsx                 # Main app component & state
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── screenshots/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd student-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder.

## React Concepts Used

- **Functional Components** — All components are functions
- **useState** — Managing form data, student list, modals, search, filter, theme
- **useEffect** — Syncing state to localStorage, applying theme
- **Props** — Parent-to-child communication for data and callbacks
- **Conditional Rendering** — Modals, empty states, error messages
- **List Rendering** — Mapping over student array with keys
- **Event Handling** — Form submission, clicks, input changes
- **Lifting State Up** — App.jsx manages global state, passes down via props

## Screenshots

*Add screenshots to the `screenshots/` folder and reference them here.*

## Author

Built as part of the Skillinf Full Stack Web Development Internship (Week 2).
