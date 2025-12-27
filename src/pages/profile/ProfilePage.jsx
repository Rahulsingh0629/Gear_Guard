import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { getInitials } from '../../utils/helpers'
import styles from './ProfilePage.module.css'

const ProfilePage = () => {
  const { user, logout } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [formData, setFormData] = useState({
    phone: user?.phone || '',
    avatar: user?.avatar || '',
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [passwordErrors, setPasswordErrors] = useState({})

  // Mock data based on role - replace with actual API calls
  const getRoleBasedData = () => {
    if (!user) return null

    switch (user.role) {
      case 'technician':
        return {
          assignedTeam: 'Team A',
          activeRequests: 5,
          completedRequests: 42,
          averageRepairTime: '2.5 hours',
          assignedRequests: [
            { id: 1, title: 'Fix Conveyor Belt', equipment: 'Conveyor A', priority: 'high', dueDate: '2024-01-20' },
            { id: 2, title: 'Replace Motor Bearing', equipment: 'Motor 3', priority: 'medium', dueDate: '2024-01-22' },
          ],
        }
      case 'manager':
        return {
          teamsManaged: ['Team A', 'Team B'],
          openRequests: 28,
          overdueRequests: 7,
          preventiveSchedules: 15,
        }
      case 'admin':
        return {
          teamsManaged: ['Team A', 'Team B', 'Team C', 'Team D'],
          openRequests: 45,
          overdueRequests: 12,
          preventiveSchedules: 32,
        }
      default:
        return {
          requestsCreated: 8,
          recentRequests: [
            { id: 1, title: 'Service Request', status: 'inProgress', createdDate: '2024-01-15' },
            { id: 2, title: 'Maintenance Request', status: 'repaired', createdDate: '2024-01-10' },
          ],
          lastRequestStatus: 'inProgress',
        }
    }
  }

  const roleData = getRoleBasedData()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({ ...prev, [name]: value }))
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSave = async () => {
    // Mock API call - replace with actual
    console.log('Saving profile:', formData)
    setIsEditing(false)
    // Update user context if needed
  }

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()

    const errors = {}
    if (!passwordData.currentPassword) {
      errors.currentPassword = 'Current password is required'
    }
    if (!passwordData.newPassword) {
      errors.newPassword = 'New password is required'
    } else if (passwordData.newPassword.length < 6) {
      errors.newPassword = 'Password must be at least 6 characters'
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors)
      return
    }

    // Mock API call - replace with actual
    console.log('Changing password')
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setIsChangingPassword(false)
    setPasswordErrors({})
  }

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  if (!user) {
    return <div className={styles.loading}>Loading profile...</div>
  }

  return (
    <div className={styles.profilePage}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Profile</h1>
        <p className={styles.subtitle}>Manage your account information and preferences</p>
      </div>

      <div className={styles.content}>
        {/* Basic Profile Information */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Basic Information</h2>
            {!isEditing ? (
              <button className={styles.editButton} onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            ) : (
              <div className={styles.editActions}>
                <button className={styles.cancelButton} onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
                <button className={styles.saveButton} onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            )}
          </div>

          <div className={styles.profileCard}>
            <div className={styles.avatarSection}>
              <div className={styles.avatar}>
                {formData.avatar ? (
                  <img src={formData.avatar} alt="Profile" />
                ) : (
                  <span>{getInitials(user.name)}</span>
                )}
              </div>
              {isEditing && (
                <button className={styles.avatarButton}>Change Avatar</button>
              )}
            </div>

            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.label}>Full Name</span>
                <span className={styles.value}>{user.name}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Email</span>
                <span className={styles.value}>{user.email}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Phone</span>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={styles.input}
                    placeholder="Enter phone number"
                  />
                ) : (
                  <span className={styles.value}>{formData.phone || 'Not provided'}</span>
                )}
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Role</span>
                <span className={`${styles.value} ${styles.roleBadge}`}>
                  {user.role?.charAt(0).toUpperCase() + user.role?.slice(1) || 'User'}
                </span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Department</span>
                <span className={styles.value}>{user.department || 'Not assigned'}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Account Status</span>
                <span className={`${styles.value} ${styles.statusActive}`}>Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Role-Based Content */}
        {roleData && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              {user.role === 'technician' && 'Technician Information'}
              {user.role === 'manager' && 'Manager Overview'}
              {user.role === 'admin' && 'Administrator Overview'}
              {!['technician', 'manager', 'admin'].includes(user.role) && 'Activity Summary'}
            </h2>

            <div className={styles.roleCard}>
              {user.role === 'technician' && (
                <>
                  <div className={styles.roleGrid}>
                    <div className={styles.roleStat}>
                      <span className={styles.roleStatLabel}>Assigned Team</span>
                      <span className={styles.roleStatValue}>{roleData.assignedTeam}</span>
                    </div>
                    <div className={styles.roleStat}>
                      <span className={styles.roleStatLabel}>Active Requests</span>
                      <span className={styles.roleStatValue}>{roleData.activeRequests}</span>
                    </div>
                    <div className={styles.roleStat}>
                      <span className={styles.roleStatLabel}>Completed Requests</span>
                      <span className={styles.roleStatValue}>{roleData.completedRequests}</span>
                    </div>
                    <div className={styles.roleStat}>
                      <span className={styles.roleStatLabel}>Average Repair Time</span>
                      <span className={styles.roleStatValue}>{roleData.averageRepairTime}</span>
                    </div>
                  </div>
                  {roleData.assignedRequests && roleData.assignedRequests.length > 0 && (
                    <div className={styles.requestsList}>
                      <h4 className={styles.requestsTitle}>Current Assigned Requests</h4>
                      {roleData.assignedRequests.map((request) => (
                        <div key={request.id} className={styles.requestItem}>
                          <div>
                            <strong>{request.title}</strong>
                            <span className={styles.requestEquipment}>{request.equipment}</span>
                          </div>
                          <div className={styles.requestMeta}>
                            <span className={styles.priority}>{request.priority}</span>
                            <span className={styles.dueDate}>Due: {request.dueDate}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {['manager', 'admin'].includes(user.role) && (
                <div className={styles.roleGrid}>
                  <div className={styles.roleStat}>
                    <span className={styles.roleStatLabel}>Teams Managed</span>
                    <span className={styles.roleStatValue}>{roleData.teamsManaged?.length || 0}</span>
                    {roleData.teamsManaged && (
                      <span className={styles.roleStatSub}>{roleData.teamsManaged.join(', ')}</span>
                    )}
                  </div>
                  <div className={styles.roleStat}>
                    <span className={styles.roleStatLabel}>Open Requests</span>
                    <span className={styles.roleStatValue}>{roleData.openRequests}</span>
                  </div>
                  <div className={styles.roleStat}>
                    <span className={styles.roleStatLabel}>Overdue Requests</span>
                    <span className={styles.roleStatValue}>{roleData.overdueRequests}</span>
                  </div>
                  <div className={styles.roleStat}>
                    <span className={styles.roleStatLabel}>Preventive Schedules</span>
                    <span className={styles.roleStatValue}>{roleData.preventiveSchedules}</span>
                  </div>
                </div>
              )}

              {!['technician', 'manager', 'admin'].includes(user.role) && (
                <>
                  <div className={styles.roleGrid}>
                    <div className={styles.roleStat}>
                      <span className={styles.roleStatLabel}>Requests Created</span>
                      <span className={styles.roleStatValue}>{roleData.requestsCreated}</span>
                    </div>
                    <div className={styles.roleStat}>
                      <span className={styles.roleStatLabel}>Last Request Status</span>
                      <span className={styles.roleStatValue}>{roleData.lastRequestStatus}</span>
                    </div>
                  </div>
                  {roleData.recentRequests && roleData.recentRequests.length > 0 && (
                    <div className={styles.requestsList}>
                      <h4 className={styles.requestsTitle}>Recent Request History</h4>
                      {roleData.recentRequests.map((request) => (
                        <div key={request.id} className={styles.requestItem}>
                          <div>
                            <strong>{request.title}</strong>
                            <span className={styles.requestStatus}>{request.status}</span>
                          </div>
                          <span className={styles.requestDate}>{request.createdDate}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* Activity & Security */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Activity & Security</h2>

          <div className={styles.securityCard}>
            <div className={styles.securityItem}>
              <span className={styles.label}>Last Login</span>
              <span className={styles.value}>2024-01-15 10:30 AM</span>
            </div>

            <div className={styles.securityItem}>
              <span className={styles.label}>Recent Activity</span>
              <div className={styles.activityTimeline}>
                <div className={styles.activityItem}>
                  <span className={styles.activityTime}>2 hours ago</span>
                  <span className={styles.activityText}>Viewed Equipment List</span>
                </div>
                <div className={styles.activityItem}>
                  <span className={styles.activityTime}>1 day ago</span>
                  <span className={styles.activityText}>Created Maintenance Request</span>
                </div>
                <div className={styles.activityItem}>
                  <span className={styles.activityTime}>3 days ago</span>
                  <span className={styles.activityText}>Updated Profile</span>
                </div>
              </div>
            </div>

            <div className={styles.securityActions}>
              {!isChangingPassword ? (
                <button
                  className={styles.changePasswordButton}
                  onClick={() => setIsChangingPassword(true)}
                >
                  Change Password
                </button>
              ) : (
                <form onSubmit={handlePasswordSubmit} className={styles.passwordForm}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className={`${styles.input} ${passwordErrors.currentPassword ? styles.inputError : ''}`}
                    />
                    {passwordErrors.currentPassword && (
                      <span className={styles.errorText}>{passwordErrors.currentPassword}</span>
                    )}
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      className={`${styles.input} ${passwordErrors.newPassword ? styles.inputError : ''}`}
                    />
                    {passwordErrors.newPassword && (
                      <span className={styles.errorText}>{passwordErrors.newPassword}</span>
                    )}
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      className={`${styles.input} ${passwordErrors.confirmPassword ? styles.inputError : ''}`}
                    />
                    {passwordErrors.confirmPassword && (
                      <span className={styles.errorText}>{passwordErrors.confirmPassword}</span>
                    )}
                  </div>
                  <div className={styles.passwordActions}>
                    <button
                      type="button"
                      className={styles.cancelButton}
                      onClick={() => {
                        setIsChangingPassword(false)
                        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
                        setPasswordErrors({})
                      }}
                    >
                      Cancel
                    </button>
                    <button type="submit" className={styles.saveButton}>
                      Update Password
                    </button>
                  </div>
                </form>
              )}

              <button className={styles.logoutButton} onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage

