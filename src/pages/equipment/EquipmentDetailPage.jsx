import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import styles from './EquipmentDetailPage.module.css'

const EquipmentDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [equipment, setEquipment] = useState(null)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchEquipment = async () => {
      setLoading(true)
      setTimeout(() => {
        setEquipment({
          id: parseInt(id),
          name: 'Conveyor A',
          department: 'Production',
          location: 'Floor 1',
          status: 'operational',
          category: 'Conveyor Systems',
          manufacturer: 'Industrial Corp',
          model: 'CA-2023',
          serialNumber: 'SN-12345',
          installationDate: '2023-01-15',
          lastMaintenance: '2024-01-10',
          nextMaintenance: '2024-02-10',
        })
        setRequests([
          { id: 1, title: 'Fix Conveyor Belt', status: 'inProgress', priority: 'high', createdDate: '2024-01-12', technician: 'John Doe' },
          { id: 2, title: 'Replace Motor Bearing', status: 'new', priority: 'medium', createdDate: '2024-01-14', technician: null },
        ])
        setLoading(false)
      }, 1000)
    }

    fetchEquipment()
  }, [id])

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

  const getRequestStatusColor = (status) => {
    switch (status) {
      case 'new':
        return styles.statusNew
      case 'inProgress':
        return styles.statusInProgress
      case 'repaired':
        return styles.statusRepaired
      case 'scrap':
        return styles.statusScrap
      default:
        return ''
    }
  }

  if (loading) {
    return <div className={styles.loading}>Loading equipment details...</div>
  }

  if (!equipment) {
    return <div className={styles.error}>Equipment not found</div>
  }

  return (
    <div className={styles.equipmentDetail}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate('/equipment')}>
          ← Back to Equipment
        </button>
        <div className={styles.headerContent}>
          <div>
            <h1 className={styles.title}>{equipment.name}</h1>
            <p className={styles.subtitle}>{equipment.category}</p>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.maintenanceButton}>
              Schedule Maintenance
            </button>
            <span className={`${styles.status} ${getStatusColor(equipment.status)}`}>
              {equipment.status}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.mainInfo}>
          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>Equipment Information</h3>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.label}>Department:</span>
                <span className={styles.value}>{equipment.department}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Location:</span>
                <span className={styles.value}>{equipment.location}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Manufacturer:</span>
                <span className={styles.value}>{equipment.manufacturer}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Model:</span>
                <span className={styles.value}>{equipment.model}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Serial Number:</span>
                <span className={styles.value}>{equipment.serialNumber}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Installation Date:</span>
                <span className={styles.value}>{equipment.installationDate}</span>
              </div>
            </div>
          </div>

          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>Maintenance Schedule</h3>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.label}>Last Maintenance:</span>
                <span className={styles.value}>{equipment.lastMaintenance}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Next Maintenance:</span>
                <span className={styles.value}>{equipment.nextMaintenance}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.requestsSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              Related Requests
              {requests.length > 0 && (
                <span className={styles.badge}>{requests.length}</span>
              )}
            </h2>
            <button
              className={styles.newRequestButton}
              onClick={() => navigate(`/maintenance/request/new?equipment=${equipment.id}`)}
            >
              + New Request
            </button>
          </div>

          {requests.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No maintenance requests for this equipment</p>
              <button
                className={styles.createButton}
                onClick={() => navigate(`/maintenance/request/new?equipment=${equipment.id}`)}
              >
                Create First Request
              </button>
            </div>
          ) : (
            <div className={styles.requestsList}>
              {requests.map((request) => (
                <div key={request.id} className={styles.requestCard}>
                  <div className={styles.requestHeader}>
                    <h4 className={styles.requestTitle}>{request.title}</h4>
                    <span className={`${styles.requestStatus} ${getRequestStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </div>
                  <div className={styles.requestBody}>
                    <div className={styles.requestInfo}>
                      <span className={styles.label}>Priority:</span>
                      <span className={styles.value}>{request.priority}</span>
                    </div>
                    <div className={styles.requestInfo}>
                      <span className={styles.label}>Created:</span>
                      <span className={styles.value}>{request.createdDate}</span>
                    </div>
                    {request.technician && (
                      <div className={styles.requestInfo}>
                        <span className={styles.label}>Technician:</span>
                        <span className={styles.value}>{request.technician}</span>
                      </div>
                    )}
                  </div>
                  <div className={styles.requestActions}>
                    <button
                      className={styles.viewButton}
                      onClick={() => navigate(`/maintenance/request/${request.id}/edit`)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default EquipmentDetailPage

