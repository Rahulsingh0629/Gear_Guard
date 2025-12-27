import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import styles from './TeamDetailPage.module.css'

const TeamDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [team, setTeam] = useState(null)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchTeam = async () => {
      setLoading(true)
      setTimeout(() => {
        setTeam({
          id: parseInt(id),
          name: 'Team A',
          members: [
            { id: 1, name: 'John Doe', role: 'Senior Technician', email: 'john@example.com' },
            { id: 2, name: 'Jane Smith', role: 'Technician', email: 'jane@example.com' },
            { id: 3, name: 'Mike Johnson', role: 'Technician', email: 'mike@example.com' },
          ],
          activeRequests: 5,
          completedRequests: 42,
        })
        setRequests([
          { id: 1, title: 'Fix Conveyor Belt', equipment: 'Conveyor A', status: 'inProgress', priority: 'high', assignedTo: 'John Doe' },
          { id: 2, title: 'Replace Motor Bearing', equipment: 'Motor 3', status: 'inProgress', priority: 'medium', assignedTo: 'Jane Smith' },
          { id: 3, title: 'Repair Hydraulic System', equipment: 'Press 2', status: 'new', priority: 'high', assignedTo: 'Mike Johnson' },
        ])
        setLoading(false)
      }, 1000)
    }

    fetchTeam()
  }, [id])

  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
        return styles.statusNew
      case 'inProgress':
        return styles.statusInProgress
      case 'repaired':
        return styles.statusRepaired
      default:
        return ''
    }
  }

  if (loading) {
    return <div className={styles.loading}>Loading team details...</div>
  }

  if (!team) {
    return <div className={styles.error}>Team not found</div>
  }

  return (
    <div className={styles.teamDetail}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate('/teams')}>
          ← Back to Teams
        </button>
        <div className={styles.headerContent}>
          <div>
            <h1 className={styles.title}>{team.name}</h1>
            <p className={styles.subtitle}>Maintenance Team</p>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Active Requests</span>
              <span className={styles.statValue}>{team.activeRequests}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Completed</span>
              <span className={styles.statValue}>{team.completedRequests}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.membersSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Team Members</h2>
            <button className={styles.addButton}>+ Add Member</button>
          </div>
          <div className={styles.membersList}>
            {team.members.map((member) => (
              <div key={member.id} className={styles.memberCard}>
                <div className={styles.memberAvatar}>
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className={styles.memberInfo}>
                  <h4 className={styles.memberName}>{member.name}</h4>
                  <p className={styles.memberRole}>{member.role}</p>
                  <p className={styles.memberEmail}>{member.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.requestsSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              Active Requests
              {requests.length > 0 && (
                <span className={styles.badge}>{requests.length}</span>
              )}
            </h2>
          </div>

          {requests.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No active requests for this team</p>
            </div>
          ) : (
            <div className={styles.requestsList}>
              {requests.map((request) => (
                <div key={request.id} className={styles.requestCard}>
                  <div className={styles.requestHeader}>
                    <h4 className={styles.requestTitle}>{request.title}</h4>
                    <span className={`${styles.requestStatus} ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </div>
                  <div className={styles.requestBody}>
                    <div className={styles.requestInfo}>
                      <span className={styles.label}>Equipment:</span>
                      <span className={styles.value}>{request.equipment}</span>
                    </div>
                    <div className={styles.requestInfo}>
                      <span className={styles.label}>Priority:</span>
                      <span className={styles.value}>{request.priority}</span>
                    </div>
                    <div className={styles.requestInfo}>
                      <span className={styles.label}>Assigned To:</span>
                      <span className={styles.value}>{request.assignedTo}</span>
                    </div>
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

export default TeamDetailPage

