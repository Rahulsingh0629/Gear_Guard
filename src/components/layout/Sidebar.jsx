import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/maintenance/kanban', icon: '📋', label: 'Kanban Board' },
    { path: '/maintenance/calendar', icon: '📅', label: 'Calendar' },
    { path: '/equipment', icon: '⚙️', label: 'Equipment' },
    { path: '/teams', icon: '👥', label: 'Teams' },
    { path: '/reports', icon: '📈', label: 'Reports' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ]

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <ul className={styles.menu}>
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `${styles.menuItem} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.icon}>{item.icon}</span>
                <span className={styles.label}>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar

