import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './EquipmentListPage.module.css'

const EquipmentListPage = () => {
  const [equipment, setEquipment] = useState([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('table') // 'table' or 'cards'
  const [filters, setFilters] = useState({
    department: '',
    location: '',
    search: '',
  })
  const navigate = useNavigate()
  const { user } = useAuth()
  
  // Check if user can add equipment (Admin/Manager only)
  const canAddEquipment = user && ['admin', 'manager'].includes(user.role)

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchEquipment = async () => {
      setLoading(true)
      setTimeout(() => {
        setEquipment([
          { id: 1, name: 'Conveyor A', department: 'Production', location: 'Floor 1', status: 'operational', openRequests: 2 },
          { id: 2, name: 'Motor 3', department: 'Production', location: 'Floor 2', status: 'maintenance', openRequests: 1 },
          { id: 3, name: 'Press 2', department: 'Manufacturing', location: 'Floor 1', status: 'operational', openRequests: 0 },
          { id: 4, name: 'Cooler 1', department: 'Utilities', location: 'Basement', status: 'operational', openRequests: 0 },
          { id: 5, name: 'Sensor 5', department: 'Quality', location: 'Floor 2', status: 'operational', openRequests: 1 },
          { id: 6, name: 'Filter System', department: 'Utilities', location: 'Basement', status: 'operational', openRequests: 0 },
        ])
        setLoading(false)
      }, 1000)
    }

    fetchEquipment()
  }, [])

  const filteredEquipment = equipment.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(filters.search.toLowerCase())
    const matchesDepartment = !filters.department || item.department === filters.department
    const matchesLocation = !filters.location || item.location === filters.location
    return matchesSearch && matchesDepartment && matchesLocation
  })

  const departments = [...new Set(equipment.map((item) => item.department))]
  const locations = [...new Set(equipment.map((item) => item.location))]

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational':
        return styles.statusOperational
      case 'maintenance':
        return styles.statusMaintenance
      case 'down':
        return styles.statusDown
      default:
        return ''
    }
  }

  return (
    <div className={styles.equipmentList}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Equipment Management</h1>
          <p className={styles.subtitle}>Manage and monitor your equipment</p>
        </div>
        {canAddEquipment && (
          <div className={styles.actions}>
            <button className={styles.addButton} onClick={() => navigate('/equipment/new')}>
              + Add Equipment
            </button>
          </div>
        )}
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search equipment..."
          className={styles.searchInput}
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          className={styles.filterSelect}
          value={filters.department}
          onChange={(e) => setFilters({ ...filters, department: e.target.value })}
        >
          <option value="">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        <select
          className={styles.filterSelect}
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        >
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewButton} ${view === 'table' ? styles.active : ''}`}
            onClick={() => setView('table')}
          >
            Table
          </button>
          <button
            className={`${styles.viewButton} ${view === 'cards' ? styles.active : ''}`}
            onClick={() => setView('cards')}
          >
            Cards
          </button>
        </div>
      </div>

      {loading ? (
        <div className={styles.loading}>Loading equipment...</div>
      ) : view === 'table' ? (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Location</th>
                <th>Status</th>
                <th>Open Requests</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEquipment.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                  </td>
                  <td>{item.department}</td>
                  <td>{item.location}</td>
                  <td>
                    <span className={`${styles.status} ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    {item.openRequests > 0 ? (
                      <span className={styles.badge}>{item.openRequests}</span>
                    ) : (
                      <span className={styles.noRequests}>0</span>
                    )}
                  </td>
                  <td>
                    <button
                      className={styles.viewButton}
                      onClick={() => navigate(`/equipment/${item.id}`)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.cardsGrid}>
          {filteredEquipment.map((item) => (
            <div key={item.id} className={styles.card} onClick={() => navigate(`/equipment/${item.id}`)}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{item.name}</h3>
                <span className={`${styles.status} ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardInfo}>
                  <span className={styles.label}>Department:</span>
                  <span className={styles.value}>{item.department}</span>
                </div>
                <div className={styles.cardInfo}>
                  <span className={styles.label}>Location:</span>
                  <span className={styles.value}>{item.location}</span>
                </div>
                <div className={styles.cardInfo}>
                  <span className={styles.label}>Open Requests:</span>
                  <span className={styles.value}>
                    {item.openRequests > 0 ? (
                      <span className={styles.badge}>{item.openRequests}</span>
                    ) : (
                      '0'
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default EquipmentListPage

