import { useState, useEffect } from 'react'
import RequestsPerTeamChart from '../../components/charts/RequestsPerTeamChart'
import RequestsPerCategoryChart from '../../components/charts/RequestsPerCategoryChart'
import DowntimeChart from '../../components/charts/DowntimeChart'
import styles from './ReportsPage.module.css'

const ReportsPage = () => {
  const [dateRange, setDateRange] = useState({
    start: '2024-01-01',
    end: '2024-01-31',
  })
  const [filters, setFilters] = useState({
    department: '',
    team: '',
  })
  const [loading, setLoading] = useState(false)

  const handleDateChange = (e) => {
    const { name, value } = e.target
    setDateRange((prev) => ({ ...prev, [name]: value }))
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const handleGenerateReport = () => {
    setLoading(true)
    // Mock API call
    setTimeout(() => {
      setLoading(false)
      console.log('Generating report with filters:', { dateRange, filters })
    }, 1000)
  }

  return (
    <div className={styles.reportsPage}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Reports & Analytics</h1>
          <p className={styles.subtitle}>Analyze maintenance performance and trends</p>
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label htmlFor="start" className={styles.label}>
            Start Date
          </label>
          <input
            id="start"
            name="start"
            type="date"
            value={dateRange.start}
            onChange={handleDateChange}
            className={styles.input}
          />
        </div>
        <div className={styles.filterGroup}>
          <label htmlFor="end" className={styles.label}>
            End Date
          </label>
          <input
            id="end"
            name="end"
            type="date"
            value={dateRange.end}
            onChange={handleDateChange}
            className={styles.input}
          />
        </div>
        <div className={styles.filterGroup}>
          <label htmlFor="department" className={styles.label}>
            Department
          </label>
          <select
            id="department"
            name="department"
            value={filters.department}
            onChange={handleFilterChange}
            className={styles.input}
          >
            <option value="">All Departments</option>
            <option value="Production">Production</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Utilities">Utilities</option>
            <option value="Quality">Quality</option>
          </select>
        </div>
        <div className={styles.filterGroup}>
          <label htmlFor="team" className={styles.label}>
            Team
          </label>
          <select
            id="team"
            name="team"
            value={filters.team}
            onChange={handleFilterChange}
            className={styles.input}
          >
            <option value="">All Teams</option>
            <option value="Team A">Team A</option>
            <option value="Team B">Team B</option>
            <option value="Team C">Team C</option>
            <option value="Team D">Team D</option>
          </select>
        </div>
        <div className={styles.filterGroup}>
          <button
            className={styles.generateButton}
            onClick={handleGenerateReport}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Report'}
          </button>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Requests per Team</h3>
          <RequestsPerTeamChart />
        </div>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Requests per Equipment Category</h3>
          <RequestsPerCategoryChart />
        </div>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Downtime Overview</h3>
          <DowntimeChart />
        </div>
      </div>

      <div className={styles.summaryCards}>
        <div className={styles.summaryCard}>
          <h4 className={styles.summaryTitle}>Total Requests</h4>
          <p className={styles.summaryValue}>156</p>
          <span className={styles.summaryChange}>+12% from last month</span>
        </div>
        <div className={styles.summaryCard}>
          <h4 className={styles.summaryTitle}>Average Resolution Time</h4>
          <p className={styles.summaryValue}>2.5 days</p>
          <span className={styles.summaryChange}>-8% from last month</span>
        </div>
        <div className={styles.summaryCard}>
          <h4 className={styles.summaryTitle}>Equipment Uptime</h4>
          <p className={styles.summaryValue}>97.2%</p>
          <span className={styles.summaryChange}>+1.2% from last month</span>
        </div>
        <div className={styles.summaryCard}>
          <h4 className={styles.summaryTitle}>Cost Savings</h4>
          <p className={styles.summaryValue}>$45,230</p>
          <span className={styles.summaryChange}>+15% from last month</span>
        </div>
      </div>
    </div>
  )
}

export default ReportsPage

