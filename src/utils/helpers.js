/**
 * Format date to readable string
 */
export const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Format date and time
 */
export const formatDateTime = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Get initials from name
 */
export const getInitials = (name) => {
  if (!name) return 'U'
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Truncate text
 */
export const truncate = (text, length = 50) => {
  if (!text || text.length <= length) return text
  return text.slice(0, length) + '...'
}

/**
 * Check if date is overdue
 */
export const isOverdue = (date) => {
  if (!date) return false
  return new Date(date) < new Date()
}

/**
 * Get status color class
 */
export const getStatusColor = (status) => {
  const statusMap = {
    new: 'primary',
    inProgress: 'warning',
    repaired: 'success',
    scrap: 'danger',
    operational: 'success',
    maintenance: 'warning',
    down: 'danger',
  }
  return statusMap[status] || 'secondary'
}

