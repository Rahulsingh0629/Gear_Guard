# GearGuard - Project Structure

## 📁 Complete Project Structure

```
gear-guard-frontend/
├── public/
├── src/
│   ├── api/
│   │   ├── apiService.js          # Axios instance with interceptors
│   │   ├── authService.js         # Authentication API calls
│   │   └── config.js               # API configuration and endpoints
│   │
│   ├── components/
│   │   ├── charts/
│   │   │   ├── DowntimeChart.jsx
│   │   │   ├── RequestsByStatusChart.jsx
│   │   │   ├── RequestsByTeamChart.jsx
│   │   │   ├── RequestsPerCategoryChart.jsx
│   │   │   └── RequestsPerTeamChart.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── KPICard.jsx
│   │   │   ├── KPICard.module.css
│   │   │   ├── QuickActionButton.jsx
│   │   │   └── QuickActionButton.module.css
│   │   │
│   │   ├── kanban/
│   │   │   ├── KanbanCard.jsx
│   │   │   ├── KanbanCard.module.css
│   │   │   ├── KanbanColumn.jsx
│   │   │   └── KanbanColumn.module.css
│   │   │
│   │   └── layout/
│   │       ├── Header.jsx
│   │       ├── Header.module.css
│   │       ├── MainLayout.jsx
│   │       ├── MainLayout.module.css
│   │       ├── Sidebar.jsx
│   │       └── Sidebar.module.css
│   │
│   ├── context/
│   │   └── AuthContext.jsx         # Authentication context provider
│   │
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   └── useLocalStorage.js
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── LoginPage.module.css
│   │   │   ├── SignUpPage.jsx
│   │   │   └── SignUpPage.module.css
│   │   │
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.jsx
│   │   │   └── DashboardPage.module.css
│   │   │
│   │   ├── equipment/
│   │   │   ├── EquipmentDetailPage.jsx
│   │   │   ├── EquipmentDetailPage.module.css
│   │   │   ├── EquipmentListPage.jsx
│   │   │   └── EquipmentListPage.module.css
│   │   │
│   │   ├── maintenance/
│   │   │   ├── CalendarPage.jsx
│   │   │   ├── CalendarPage.module.css
│   │   │   ├── KanbanBoardPage.jsx
│   │   │   ├── KanbanBoardPage.module.css
│   │   │   ├── RequestFormPage.jsx
│   │   │   └── RequestFormPage.module.css
│   │   │
│   │   ├── reports/
│   │   │   ├── ReportsPage.jsx
│   │   │   └── ReportsPage.module.css
│   │   │
│   │   └── teams/
│   │       ├── TeamDetailPage.jsx
│   │       ├── TeamDetailPage.module.css
│   │       ├── TeamListPage.jsx
│   │       └── TeamListPage.module.css
│   │
│   ├── styles/
│   │   └── index.css               # Global styles and CSS variables
│   │
│   ├── utils/
│   │   └── helpers.js              # Utility functions
│   │
│   ├── App.jsx                     # Main app component with routing
│   └── main.jsx                    # Entry point
│
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vite.config.js
└── PROJECT_STRUCTURE.md
```

## 🎯 Features Implemented

### ✅ Authentication
- Login page with email/password
- Sign up page with form validation
- Protected routes
- Auth context with token management
- Forgot password link (UI ready)

### ✅ Dashboard
- KPI cards (Total Equipment, Open Requests, In Progress, Overdue)
- Charts (Requests by Status, Requests by Team)
- Quick action buttons
- Loading states and skeletons

### ✅ Kanban Board
- Drag & drop functionality using @dnd-kit
- Four columns: New, In Progress, Repaired, Scrap
- Request cards with technician avatars
- Overdue highlighting
- Priority indicators

### ✅ Calendar View
- Monthly calendar view
- Event indicators
- Click date to create request
- Preventive maintenance scheduling

### ✅ Equipment Management
- Equipment list (table and card views)
- Filters (Department, Location, Search)
- Equipment detail page
- Related requests display
- Smart maintenance button

### ✅ Maintenance Requests
- Create/Edit request form
- Request types (Corrective, Preventive)
- Equipment selection
- Status workflow visualization
- Duration and scheduling

### ✅ Team Management
- Team list page
- Team detail page
- Team members display
- Active requests per team

### ✅ Reports & Analytics
- Requests per team chart
- Requests per equipment category chart
- Downtime overview chart
- Date range filters
- Summary cards

## 🛠️ Tech Stack

- **React.js 18** with Vite
- **JavaScript** (ES6+)
- **CSS Modules** (No Tailwind, No Bootstrap)
- **React Router v6** for routing
- **Context API** for state management
- **Axios** for API calls
- **@dnd-kit** for drag & drop
- **Recharts** for data visualization
- **date-fns** for date manipulation

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
VITE_API_BASE_URL=http://localhost:8000/api
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 📝 Notes

- All API calls are currently mocked with setTimeout
- Replace mock data with actual API endpoints in:
  - `src/api/authService.js`
  - Page components (Dashboard, Equipment, Teams, etc.)
- Authentication tokens are stored in localStorage
- All styling uses CSS Modules (no external CSS frameworks)
- The app is fully responsive with desktop-first approach

## 🎨 Design System

- **Colors**: Neutral palette (grey, blue, white)
- **Typography**: System font stack
- **Spacing**: Consistent spacing scale
- **Shadows**: Subtle elevation system
- **Transitions**: Smooth animations throughout

## 📦 Key Dependencies

- react, react-dom
- react-router-dom
- axios
- @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities
- recharts
- date-fns

