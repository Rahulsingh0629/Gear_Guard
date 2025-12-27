import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './TeamListPage.module.css'

const TeamListPage = () => {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()
  
  // Check if user can create teams (Admin/Manager only)
  const canCreateTeam = user && ['admin', 'manager'].includes(user.role)

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchTeams = async () => {
      setLoading(true)
      setTimeout(() => {
        setTeams([
          {
            id: 1,
            name: 'Team A',
            members: ['John Doe', 'Jane Smith', 'Mike Johnson'],
            activeRequests: 5,
            completedRequests: 42,
          },
          {
            id: 2,
            name: 'Team B',
            members: ['Sarah Williams', 'David Brown', 'Emily Davis'],
            activeRequests: 3,
            completedRequests: 38,
          },
          {
            id: 3,
            name: 'Team C',
            members: ['Robert Wilson', 'Lisa Anderson'],
            activeRequests: 2,
            completedRequests: 28,
          },
          {
            id: 4,
            name: 'Team D',
            members: ['James Taylor', 'Maria Garcia', 'Chris Martinez'],
            activeRequests: 1,
            completedRequests: 15,
          },
        ])
        setLoading(false)
      }, 1000)
    }

    fetchTeams()
  }, [])

  if (loading) {
    return <div className={styles.loading}>Loading teams...</div>
  }

  return (
    <div className={styles.teamList}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Maintenance Teams</h1>
          <p className={styles.subtitle}>Manage your maintenance teams and members</p>
        </div>
        {canCreateTeam && (
          <button className={styles.addButton} onClick={() => navigate('/teams/new')}>
            + Add Team
          </button>
        )}
      </div>

      <div className={styles.teamsGrid}>
        {teams.map((team) => (
          <div
            key={team.id}
            className={styles.teamCard}
            onClick={() => navigate(`/teams/${team.id}`)}
          >
            <div className={styles.cardHeader}>
              <h3 className={styles.teamName}>{team.name}</h3>
              <span className={styles.activeBadge}>{team.activeRequests} active</span>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.membersSection}>
                <h4 className={styles.sectionTitle}>Members</h4>
                <div className={styles.membersList}>
                  {team.members.map((member, index) => (
                    <div key={index} className={styles.member}>
                      <div className={styles.memberAvatar}>
                        {member.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <span className={styles.memberName}>{member}</span>
                    </div>
                  ))}
                </div>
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
            <div className={styles.cardFooter}>
              <button
                className={styles.viewButton}
                onClick={(e) => {
                  e.stopPropagation()
                  navigate(`/teams/${team.id}`)
                }}
              >
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TeamListPage

