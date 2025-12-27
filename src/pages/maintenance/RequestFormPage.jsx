import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import styles from './RequestFormPage.module.css'

const RequestFormPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const isEdit = !!id
  const equipmentId = searchParams.get('equipment')

  const [formData, setFormData] = useState({
    title: '',
    type: 'corrective',
    equipmentId: equipmentId || '',
    description: '',
    priority: 'medium',
    status: 'new',
    technician: '',
    duration: '',
    scheduledDate: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [equipmentList, setEquipmentList] = useState([])

  useEffect(() => {
    // Mock equipment list - replace with actual API call
    setEquipmentList([
      { id: 1, name: 'Conveyor A' },
      { id: 2, name: 'Motor 3' },
      { id: 3, name: 'Press 2' },
      { id: 4, name: 'Cooler 1' },
    ])

    if (isEdit) {
      // Load existing request data
      setFormData({
        title: 'Fix Conveyor Belt',
        type: 'corrective',
        equipmentId: '1',
        description: 'The conveyor belt needs immediate repair',
        priority: 'high',
        status: 'inProgress',
        technician: 'John Doe',
        duration: '2',
        scheduledDate: '2024-01-20',
      })
    }
  }, [id, isEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.equipmentId) {
      newErrors.equipmentId = 'Equipment selection is required'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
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

    // Mock API call - replace with actual API
    setTimeout(() => {
      console.log('Submitting request:', formData)
      setLoading(false)
      navigate('/maintenance/kanban')
    }, 1000)
  }

  return (
    <div className={styles.requestForm}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 className={styles.title}>
          {isEdit ? 'Edit Maintenance Request' : 'Create Maintenance Request'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="title" className={styles.label}>
              Request Title *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
              placeholder="Enter request title"
              disabled={loading}
            />
            {errors.title && <span className={styles.errorText}>{errors.title}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="type" className={styles.label}>
              Request Type *
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={styles.input}
              disabled={loading}
            >
              <option value="corrective">Corrective</option>
              <option value="preventive">Preventive</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="equipmentId" className={styles.label}>
              Equipment *
            </label>
            <select
              id="equipmentId"
              name="equipmentId"
              value={formData.equipmentId}
              onChange={handleChange}
              className={`${styles.input} ${errors.equipmentId ? styles.inputError : ''}`}
              disabled={loading || !!equipmentId}
            >
              <option value="">Select equipment</option>
              {equipmentList.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.name}
                </option>
              ))}
            </select>
            {errors.equipmentId && (
              <span className={styles.errorText}>{errors.equipmentId}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="priority" className={styles.label}>
              Priority *
            </label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className={styles.input}
              disabled={loading}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {isEdit && (
            <div className={styles.formGroup}>
              <label htmlFor="status" className={styles.label}>
                Status *
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={styles.input}
                disabled={loading}
              >
                <option value="new">New</option>
                <option value="inProgress">In Progress</option>
                <option value="repaired">Repaired</option>
                <option value="scrap">Scrap</option>
              </select>
            </div>
          )}

          <div className={styles.formGroup}>
            <label htmlFor="technician" className={styles.label}>
              Technician
            </label>
            <input
              id="technician"
              name="technician"
              type="text"
              value={formData.technician}
              onChange={handleChange}
              className={styles.input}
              placeholder="Assign technician"
              disabled={loading}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="scheduledDate" className={styles.label}>
              Scheduled Date
            </label>
            <input
              id="scheduledDate"
              name="scheduledDate"
              type="date"
              value={formData.scheduledDate}
              onChange={handleChange}
              className={styles.input}
              disabled={loading}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="duration" className={styles.label}>
              Duration (hours)
            </label>
            <input
              id="duration"
              name="duration"
              type="number"
              value={formData.duration}
              onChange={handleChange}
              className={styles.input}
              placeholder="Estimated duration"
              min="0"
              step="0.5"
              disabled={loading}
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.label}>
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
            placeholder="Describe the maintenance request in detail"
            rows={6}
            disabled={loading}
          />
          {errors.description && (
            <span className={styles.errorText}>{errors.description}</span>
          )}
        </div>

        {formData.type === 'preventive' && (
          <div className={styles.workflow}>
            <h3 className={styles.workflowTitle}>Preventive Maintenance Workflow</h3>
            <div className={styles.workflowSteps}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <h4>Schedule</h4>
                  <p>Request is scheduled</p>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <h4>Assign</h4>
                  <p>Technician assigned</p>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <h4>Execute</h4>
                  <p>Maintenance performed</p>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>4</div>
                <div className={styles.stepContent}>
                  <h4>Complete</h4>
                  <p>Request completed</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={styles.formActions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => navigate(-1)}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? 'Saving...' : isEdit ? 'Update Request' : 'Create Request'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default RequestFormPage

