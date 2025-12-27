import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import KanbanCard from './KanbanCard'
import styles from './KanbanColumn.module.css'

const KanbanColumn = ({ id, title, color, requests, loading }) => {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className={styles.column}>
      <div className={styles.header} style={{ borderTopColor: color }}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.count}>{requests.length}</span>
      </div>
      <div className={styles.content}>
        {loading ? (
          <div className={styles.loading}>Loading...</div>
        ) : requests.length === 0 ? (
          <div className={styles.empty}>No requests</div>
        ) : (
          requests.map((request) => (
            <KanbanCard key={request.id} request={request} />
          ))
        )}
      </div>
    </div>
  )
}

export default KanbanColumn

