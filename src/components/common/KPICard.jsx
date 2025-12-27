import styles from './KPICard.module.css'

const KPICard = ({ title, value, icon, color = 'primary', loading = false }) => {
  const colorClass = styles[color] || styles.primary

  if (loading) {
    return (
      <div className={`${styles.card} ${colorClass}`}>
        <div className={styles.skeleton}>
          <div className={styles.skeletonIcon}></div>
          <div className={styles.skeletonContent}>
            <div className={styles.skeletonTitle}></div>
            <div className={styles.skeletonValue}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.card} ${colorClass}`}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.value}>{value.toLocaleString()}</p>
      </div>
    </div>
  )
}

export default KPICard

