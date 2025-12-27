import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './AddTeamPage.module.css'

const AddTeamPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    teamLead: '',
    members: [], // Array of { id, name, isNew } objects
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [availableUsers, setAvailableUsers] = useState([])
  const [newMemberName, setNewMemberName] = useState('')

  useEffect(() => {
    // Check permissions - only Admin/Manager can access
    if (!user || !['admin', 'manager'].includes(user.role)) {
      navigate('/teams')
      return
    }

    // Mock users data - replace with actual API call
    setAvailableUsers([
      { id: 1, name: 'John Doe', role: 'technician' },
      { id: 2, name: 'Jane Smith', role: 'technician' },
      { id: 3, name: 'Mike Johnson', role: 'technician' },
      { id: 4, name: 'Sarah Williams', role: 'technician' },
      { id: 5, name: 'David Brown', role: 'technician' },
      { id: 6, name: 'Emily Davis', role: 'technician' },
    ])
  }, [user, navigate])

  const teamTypes = ['Mechanical', 'Electrical', 'IT', 'Custom']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleMemberToggle = (userId) => {
    setFormData((prev) => {
      const memberExists = prev.members.some((m) => m.id === userId && !m.isNew)
      const members = memberExists
        ? prev.members.filter((m) => m.id !== userId)
        : [
            ...prev.members,
            {
              id: userId,
              name: availableUsers.find((u) => u.id === userId)?.name || '',
              isNew: false,
            },
          ]
      return { ...prev, members }
    })
  }

  const handleAddNewMember = (e) => {
    e.preventDefault()
    if (newMemberName.trim()) {
      const memberName = newMemberName.trim()
      // Check if member already exists
      const exists = formData.members.some(
        (m) => m.name.toLowerCase() === memberName.toLowerCase()
      )
      if (!exists) {
        setFormData((prev) => ({
          ...prev,
          members: [
            ...prev.members,
            {
              id: `new-${Date.now()}`,
              name: memberName,
              isNew: true,
            },
          ],
        }))
        setNewMemberName('')
      }
    }
  }

  const handleRemoveMember = (memberId) => {
    setFormData((prev) => {
      // If the removed member was the team lead, clear the team lead selection
      const newTeamLead = prev.teamLead === memberId ? '' : prev.teamLead
      return {
        ...prev,
        members: prev.members.filter((m) => m.id !== memberId),
        teamLead: newTeamLead,
      }
    })
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Team name is required'
    }

    if (!formData.type) {
      newErrors.type = 'Team type is required'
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
      console.log('Creating team:', formData)
      // Simulate created team ID
      const newTeamId = Date.now()
      setLoading(false)
      navigate(`/teams/${newTeamId}`)
    }, 1000)
  }

  // Don't render if user doesn't have permission
  if (!user || !['admin', 'manager'].includes(user.role)) {
    return null
  }

  return (
    <div className={styles.addTeamPage}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate('/teams')}>
          ← Back to Teams
        </button>
        <h1 className={styles.title}>Create New Team</h1>
        <p className={styles.subtitle}>Set up a new maintenance team</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Team Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
              placeholder="Enter team name"
              disabled={loading}
            />
            {errors.name && <span className={styles.errorText}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="type" className={styles.label}>
              Team Type *
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={`${styles.input} ${styles.select} ${errors.type ? styles.inputError : ''}`}
              disabled={loading}
            >
              <option value="">Select team type</option>
              {teamTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.type && <span className={styles.errorText}>{errors.type}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="teamLead" className={styles.label}>
              Team Lead (Optional)
            </label>
            <select
              id="teamLead"
              name="teamLead"
              value={formData.teamLead}
              onChange={handleChange}
              className={`${styles.input} ${styles.select}`}
              disabled={loading || formData.members.length === 0}
            >
              <option value="">
                {formData.members.length === 0
                  ? 'Add members first'
                  : 'Select team lead (optional)'}
              </option>
              {formData.members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                  {member.isNew ? ' (New Member)' : ''}
                </option>
              ))}
            </select>
            {formData.members.length === 0 && (
              <span className={styles.helperText}>
                Add team members first to select a team lead
              </span>
            )}
          </div>
        </div>

        <div className={styles.membersSection}>
          <label className={styles.label}>Team Members</label>
          <p className={styles.helperText}>
            Add new members by name or select from existing users. You can choose the team lead from all selected members.
          </p>

          {/* Add New Member Input */}
          <form onSubmit={handleAddNewMember} className={styles.addMemberForm}>
            <input
              type="text"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              className={styles.newMemberInput}
              placeholder="Enter new member name"
              disabled={loading}
            />
            <button
              type="submit"
              className={styles.addMemberButton}
              disabled={loading || !newMemberName.trim()}
            >
              + Add
            </button>
          </form>

          {/* Selected Members List */}
          {formData.members.length > 0 && (
            <div className={styles.selectedMembers}>
              <h4 className={styles.selectedTitle}>Selected Members ({formData.members.length})</h4>
              <div className={styles.selectedList}>
                {formData.members.map((member) => (
                  <div key={member.id} className={styles.selectedMember}>
                    <div className={styles.memberInfo}>
                      <div className={styles.memberAvatar}>
                        {member.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </div>
                      <div>
                        <div className={styles.memberName}>{member.name}</div>
                        {member.isNew && (
                          <div className={styles.newMemberBadge}>New Member</div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => handleRemoveMember(member.id)}
                      disabled={loading}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Available Users List */}
          <div className={styles.availableUsers}>
            <h4 className={styles.availableTitle}>Available Users</h4>
            <div className={styles.membersList}>
              {availableUsers.map((user) => {
                const isSelected = formData.members.some(
                  (m) => m.id === user.id && !m.isNew
                )
                return (
                  <label key={user.id} className={styles.memberCheckbox}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleMemberToggle(user.id)}
                      disabled={loading}
                    />
                    <div className={styles.memberInfo}>
                      <div className={styles.memberAvatar}>
                        {user.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </div>
                      <div>
                        <div className={styles.memberName}>{user.name}</div>
                        <div className={styles.memberRole}>{user.role}</div>
                      </div>
                    </div>
                  </label>
                )
              })}
            </div>
          </div>
        </div>

        <div className={styles.formActions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => navigate('/teams')}
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className={styles.submitButton} disabled={loading}>
            {loading ? 'Creating...' : 'Create Team'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddTeamPage

