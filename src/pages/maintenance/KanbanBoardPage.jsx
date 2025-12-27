import { useState, useEffect } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import KanbanColumn from '../../components/kanban/KanbanColumn'
import styles from './KanbanBoardPage.module.css'

const KanbanBoardPage = () => {
  const [requests, setRequests] = useState({
    new: [],
    inProgress: [],
    repaired: [],
    scrap: [],
  })
  const [loading, setLoading] = useState(true)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchRequests = async () => {
      setLoading(true)
      setTimeout(() => {
        setRequests({
          new: [
            { id: 1, title: 'Fix Conveyor Belt', equipment: 'Conveyor A', technician: 'John Doe', priority: 'high', dueDate: '2024-01-15', overdue: true },
            { id: 2, title: 'Replace Motor Bearing', equipment: 'Motor 3', technician: 'Jane Smith', priority: 'medium', dueDate: '2024-01-20', overdue: false },
            { id: 3, title: 'Calibrate Sensor', equipment: 'Sensor 5', technician: null, priority: 'low', dueDate: '2024-01-25', overdue: false },
          ],
          inProgress: [
            { id: 4, title: 'Repair Hydraulic System', equipment: 'Press 2', technician: 'Mike Johnson', priority: 'high', dueDate: '2024-01-18', overdue: false },
            { id: 5, title: 'Service Cooling Unit', equipment: 'Cooler 1', technician: 'Sarah Williams', priority: 'medium', dueDate: '2024-01-22', overdue: false },
          ],
          repaired: [
            { id: 6, title: 'Replace Filter', equipment: 'Filter System', technician: 'John Doe', priority: 'low', dueDate: '2024-01-10', overdue: false },
            { id: 7, title: 'Fix Electrical Panel', equipment: 'Panel A', technician: 'Jane Smith', priority: 'high', dueDate: '2024-01-12', overdue: false },
          ],
          scrap: [
            { id: 8, title: 'Dispose Old Equipment', equipment: 'Machine X', technician: 'Mike Johnson', priority: 'low', dueDate: '2024-01-05', overdue: false },
          ],
        })
        setLoading(false)
      }, 1000)
    }

    fetchRequests()
  }, [])

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (!over || active.id === over.id) {
      return
    }

    const activeContainer = findContainer(active.id)
    const overContainer = findContainer(over.id)

    if (!activeContainer || !overContainer) {
      return
    }

    setRequests((prev) => {
      const activeItems = prev[activeContainer]
      const overItems = prev[overContainer]

      const activeIndex = activeItems.findIndex((item) => item.id === active.id)
      const overIndex = overItems.findIndex((item) => item.id === over.id)

      let newItems

      if (activeContainer === overContainer) {
        newItems = {
          ...prev,
          [activeContainer]: arrayMove(activeItems, activeIndex, overIndex),
        }
      } else {
        const [removed] = activeItems.splice(activeIndex, 1)
        const newActiveItems = [...activeItems]
        const newOverItems = [...overItems]
        newOverItems.splice(overIndex, 0, removed)

        newItems = {
          ...prev,
          [activeContainer]: newActiveItems,
          [overContainer]: newOverItems,
        }
      }

      return newItems
    })
  }

  const findContainer = (id) => {
    if (requests.new.find((item) => item.id === id)) return 'new'
    if (requests.inProgress.find((item) => item.id === id)) return 'inProgress'
    if (requests.repaired.find((item) => item.id === id)) return 'repaired'
    if (requests.scrap.find((item) => item.id === id)) return 'scrap'
    return null
  }

  const columns = [
    { id: 'new', title: 'New', color: '#3b82f6' },
    { id: 'inProgress', title: 'In Progress', color: '#f59e0b' },
    { id: 'repaired', title: 'Repaired', color: '#10b981' },
    { id: 'scrap', title: 'Scrap', color: '#ef4444' },
  ]

  return (
    <div className={styles.kanbanBoard}>
      <div className={styles.header}>
        <h1 className={styles.title}>Maintenance Kanban Board</h1>
        <p className={styles.subtitle}>Drag and drop requests to update their status</p>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className={styles.columns}>
          {columns.map((column) => (
            <SortableContext
              key={column.id}
              id={column.id}
              items={requests[column.id].map((item) => item.id)}
              strategy={verticalListSortingStrategy}
            >
              <KanbanColumn
                id={column.id}
                title={column.title}
                color={column.color}
                requests={requests[column.id]}
                loading={loading}
              />
            </SortableContext>
          ))}
        </div>
      </DndContext>
    </div>
  )
}

export default KanbanBoardPage

