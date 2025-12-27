import styles from './QuickActionButton.module.css'

const QuickActionButton = ({ label, icon, onClick, color = 'primary' }) => {
  const colorClass = styles[color] || styles.primary

  return (
    <button className={`${styles.button} ${colorClass}`} onClick={onClick}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
    </button>
  )
}

export default QuickActionButton

