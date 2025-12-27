import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './AddEquipmentPage.module.css'

const AddEquipmentPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    serialNumber: '',
    department: '',
    location: '',
    purchaseDate: '',
    warrantyExpiry: '',
    assignedTeam: '',
    status: 'active',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [teams, setTeams] = useState([])

  useEffect(() => {
    // Check permissions - only Admin/Manager can access
    if (!user || !['admin', 'manager'].includes(user.role)) {
      navigate('/equipment')
      return
    }

    // Mock teams data - replace with actual API call
    setTeams([
      { id: 1, name: 'Team A' },
      { id: 2, name: 'Team B' },
      { id: 3, name: 'Team C' },
      { id: 4, name: 'Team D' },
    ])
  }, [user, navigate])

  const departments = ['Production', 'Manufacturing', 'Utilities', 'Quality', 'Maintenance']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Equipment name is required'
    }

    if (!formData.serialNumber.trim()) {
      newErrors.serialNumber = 'Serial number is required'
    }

    if (!formData.department) {
      newErrors.department = 'Department is required'
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required'
    }

    if (!formData.purchaseDate) {
      newErrors.purchaseDate = 'Purchase date is required'
    }

    if (!formData.status) {
      newErrors.status = 'Status is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setLoading(true)

    // Mock API call - replace with actual
    setTimeout(() => {
      console.log('Creating equipment:', formData)
      // Simulate created equipment ID
      const newEquipmentId = Date.now()
      setLoading(false)
      navigate(`/equipment/${newEquipmentId}`)
    }, 1000)
  }

  // Don't render if user doesn't have permission
  if (!user || !['admin', 'manager'].includes(user.role)) {
    return null
  }

  return (
    <div className={styles.addEquipmentPage}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate('/equipment')}>
          ← Back to Equipment
        </button>
        <h1 className={styles.title}>Add New Equipment</h1>
        <p className={styles.subtitle}>Register a new piece of equipment in the system</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Equipment Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
              placeholder="Enter equipment name"
              disabled={loading}
            />
            {errors.name && <span className={styles.errorText}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="serialNumber" className={styles.label}>
              Serial Number *
            </label>
            <input
              id="serialNumber"
              name="serialNumber"
              type="text"
              value={formData.serialNumber}
              onChange={handleChange}
              className={`${styles.input} ${errors.serialNumber ? styles.inputError : ''}`}
              placeholder="Enter serial number"
              disabled={loading}
            />
            {errors.serialNumber && (
              <span className={styles.errorText}>{errors.serialNumber}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="department" className={styles.label}>
              Department *
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={`${styles.input} ${styles.select} ${errors.department ? styles.inputError : ''}`}
              disabled={loading}
            >
              <option value="">Select department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <span className={styles.errorText}>{errors.department}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="location" className={styles.label}>
              Location *
            </label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              className={`${styles.input} ${errors.location ? styles.inputError : ''}`}
              placeholder="Enter location"
              disabled={loading}
            />
            {errors.location && <span className={styles.errorText}>{errors.location}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="purchaseDate" className={styles.label}>
              Purchase Date *
            </label>
            <input
              id="purchaseDate"
              name="purchaseDate"
              type="date"
              value={formData.purchaseDate}
              onChange={handleChange}
              className={`${styles.input} ${errors.purchaseDate ? styles.inputError : ''}`}
              disabled={loading}
            />
            {errors.purchaseDate && (
              <span className={styles.errorText}>{errors.purchaseDate}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="warrantyExpiry" className={styles.label}>
              Warranty Expiry
            </label>
            <input
              id="warrantyExpiry"
              name="warrantyExpiry"
              type="date"
              value={formData.warrantyExpiry}
              onChange={handleChange}
              className={styles.input}
              disabled={loading}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="assignedTeam" className={styles.label}>
              Assigned Maintenance Team
            </label>
            <select
              id="assignedTeam"
              name="assignedTeam"
              value={formData.assignedTeam}
              onChange={handleChange}
              className={`${styles.input} ${styles.select}`}
              disabled={loading}
            >
              <option value="">Select team (optional)</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="status" className={styles.label}>
              Status *
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={`${styles.input} ${styles.select} ${errors.status ? styles.inputError : ''}`}
              disabled={loading}
            >
              <option value="active">Active</option>
              <option value="maintenance">Under Maintenance</option>
              <option value="scrap">Scrap</option>
            </select>
            {errors.status && <span className={styles.errorText}>{errors.status}</span>}
          </div>
        </div>

        <div className={styles.formActions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => navigate('/equipment')}
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className={styles.submitButton} disabled={loading}>
            {loading ? 'Creating...' : 'Create Equipment'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddEquipmentPage

