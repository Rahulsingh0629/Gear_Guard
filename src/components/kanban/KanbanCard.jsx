import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { format } from 'date-fns'
import styles from './KanbanCard.module.css'

const KanbanCard = ({ request }) => {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: request.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return styles.priorityHigh
      case 'medium':
        return styles.priorityMedium
      case 'low':
        return styles.priorityLow
      default:
        return ''
    }
  }

  const isOverdue = request.overdue || (request.dueDate && new Date(request.dueDate) < new Date())

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isOverdue ? styles.overdue : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className={styles.header}>
        <h4 className={styles.title}>{request.title}</h4>
        <span className={`${styles.priority} ${getPriorityColor(request.priority)}`}>
          {request.priority}
        </span>
      </div>
      <div className={styles.body}>
        <div className={styles.equipment}>
          <span className={styles.label}>Equipment:</span>
          <span className={styles.value}>{request.equipment}</span>
        </div>
        {request.dueDate && (
          <div className={styles.dueDate}>
            <span className={styles.label}>Due:</span>
            <span className={`${styles.value} ${isOverdue ? styles.overdueText : ''}`}>
              {format(new Date(request.dueDate), 'MMM dd, yyyy')}
            </span>
          </div>
        )}
      </div>
      {request.technician && (
        <div className={styles.footer}>
          <div className={styles.avatar}>
            {request.technician.split(' ').map((n) => n[0]).join('')}
          </div>
          <span className={styles.technician}>{request.technician}</span>
        </div>
      )}
    </div>
  )
}

export default KanbanCard

