import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import KPICard from '../../components/common/KPICard'
import RequestsByStatusChart from '../../components/charts/RequestsByStatusChart'
import RequestsByTeamChart from '../../components/charts/RequestsByTeamChart'
import QuickActionButton from '../../components/common/QuickActionButton'
import styles from './DashboardPage.module.css'

const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalEquipment: 0,
    openRequests: 0,
    inProgress: 0,
    overdue: 0,
  })
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchDashboardData = async () => {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        setStats({
          totalEquipment: 142,
          openRequests: 28,
          inProgress: 15,
          overdue: 7,
        })
        setLoading(false)
      }, 1000)
    }

    fetchDashboardData()
  }, [])

  const quickActions = [
    {
      label: 'New Request',
      icon: '➕',
      onClick: () => navigate('/maintenance/request/new'),
      color: 'primary',
    },
    {
      label: 'View Kanban',
      icon: '📋',
      onClick: () => navigate('/maintenance/kanban'),
      color: 'secondary',
    },
    {
      label: 'Add Equipment',
      icon: '⚙️',
      onClick: () => navigate('/equipment'),
      color: 'info',
    },
    {
      label: 'View Calendar',
      icon: '📅',
      onClick: () => navigate('/maintenance/calendar'),
      color: 'success',
    },
  ]

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Overview of your maintenance operations</p>
      </div>

      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        <KPICard
          title="Total Equipment"
          value={stats.totalEquipment}
          icon="⚙️"
          color="primary"
          loading={loading}
        />
        <KPICard
          title="Open Requests"
          value={stats.openRequests}
          icon="📋"
          color="info"
          loading={loading}
        />
        <KPICard
          title="In Progress"
          value={stats.inProgress}
          icon="🔄"
          color="warning"
          loading={loading}
        />
        <KPICard
          title="Overdue"
          value={stats.overdue}
          icon="⚠️"
          color="danger"
          loading={loading}
        />
      </div>

      {/* Quick Actions */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Quick Actions</h2>
        <div className={styles.quickActions}>
          {quickActions.map((action, index) => (
            <QuickActionButton
              key={index}
              label={action.label}
              icon={action.icon}
              onClick={action.onClick}
              color={action.color}
            />
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Requests by Status</h3>
          <RequestsByStatusChart />
        </div>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Requests by Team</h3>
          <RequestsByTeamChart />
        </div>
      </div>
    </div>
  )
}

export default DashboardPage

