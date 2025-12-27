import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import styles from './CalendarPage.module.css'

const CalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState('month') // 'month' or 'week'
  const [selectedDate, setSelectedDate] = useState(null)

  // Mock maintenance events - replace with actual API data
  const events = [
    { id: 1, title: 'Preventive Maintenance - Conveyor A', date: '2024-01-15', type: 'preventive' },
    { id: 2, title: 'Service - Motor 3', date: '2024-01-18', type: 'preventive' },
    { id: 3, title: 'Inspection - Press 2', date: '2024-01-20', type: 'preventive' },
    { id: 4, title: 'Calibration - Sensor 5', date: '2024-01-25', type: 'preventive' },
  ]

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Add days from previous/next month to fill the grid
  const startDay = monthStart.getDay()
  const endDay = monthEnd.getDay()
  const daysBefore = startDay === 0 ? 6 : startDay - 1
  const daysAfter = 7 - endDay

  const previousMonthDays = Array.from({ length: daysBefore }, (_, i) => {
    const date = new Date(monthStart)
    date.setDate(date.getDate() - daysBefore + i)
    return date
  })

  const nextMonthDays = Array.from({ length: daysAfter }, (_, i) => {
    const date = new Date(monthEnd)
    date.setDate(date.getDate() + i + 1)
    return date
  })

  const allDays = [...previousMonthDays, ...daysInMonth, ...nextMonthDays]

  const getEventsForDate = (date) => {
    return events.filter((event) => isSameDay(new Date(event.date), date))
  }

  const handleDateClick = (date) => {
    setSelectedDate(date)
    // In a real app, this would open a modal to create a request
    console.log('Create request for:', format(date, 'yyyy-MM-dd'))
  }

  const handlePrevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1))
  }

  const handleToday = () => {
    setCurrentDate(new Date())
  }

  return (
    <div className={styles.calendarPage}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Maintenance Calendar</h1>
          <p className={styles.subtitle}>Schedule and manage preventive maintenance</p>
        </div>
        <div className={styles.controls}>
          <button className={styles.button} onClick={handleToday}>
            Today
          </button>
          <div className={styles.navigation}>
            <button className={styles.navButton} onClick={handlePrevMonth}>
              ←
            </button>
            <h2 className={styles.monthTitle}>
              {format(currentDate, 'MMMM yyyy')}
            </h2>
            <button className={styles.navButton} onClick={handleNextMonth}>
              →
            </button>
          </div>
          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewButton} ${view === 'month' ? styles.active : ''}`}
              onClick={() => setView('month')}
            >
              Month
            </button>
            <button
              className={`${styles.viewButton} ${view === 'week' ? styles.active : ''}`}
              onClick={() => setView('week')}
            >
              Week
            </button>
          </div>
        </div>
      </div>

      <div className={styles.calendar}>
        <div className={styles.weekdays}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} className={styles.weekday}>
              {day}
            </div>
          ))}
        </div>
        <div className={styles.daysGrid}>
          {allDays.map((day, index) => {
            const isCurrentMonth = isSameMonth(day, currentDate)
            const isToday = isSameDay(day, new Date())
            const dayEvents = getEventsForDate(day)

            return (
              <div
                key={index}
                className={`${styles.day} ${!isCurrentMonth ? styles.otherMonth : ''} ${isToday ? styles.today : ''}`}
                onClick={() => handleDateClick(day)}
              >
                <div className={styles.dayNumber}>{format(day, 'd')}</div>
                <div className={styles.events}>
                  {dayEvents.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      className={`${styles.event} ${styles[event.type]}`}
                      title={event.title}
                    >
                      {event.title}
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <div className={styles.moreEvents}>
                      +{dayEvents.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {selectedDate && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h3>Create Maintenance Request</h3>
            <p>Date: {format(selectedDate, 'MMMM dd, yyyy')}</p>
            <button onClick={() => setSelectedDate(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CalendarPage

