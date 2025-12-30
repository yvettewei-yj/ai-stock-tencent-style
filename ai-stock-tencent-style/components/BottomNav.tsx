import styles from './BottomNav.module.css'

export default function BottomNav() {
  return (
    <nav className={styles.bottomNav}>
      <button className={styles.navItem}>
        <span className={styles.navIcon}>🧭</span>
        <span className={styles.navLabel}>发现</span>
        <span className={styles.redDot}></span>
      </button>
      <button className={styles.navItem}>
        <span className={styles.navIcon}>📈</span>
        <span className={styles.navLabel}>自选</span>
      </button>
      <button className={styles.navItem}>
        <span className={styles.navIcon}>📊</span>
        <span className={styles.navLabel}>行情</span>
      </button>
      <button className={styles.navItem}>
        <span className={styles.navIcon}>⚡</span>
        <span className={styles.navLabel}>开户</span>
      </button>
    </nav>
  )
}

