import styles from './BottomNav.module.css'

export default function BottomNav() {
  return (
    <nav className={styles.bottomNav} aria-label="移动端导航">
      <button type="button" className={`${styles.navItem} ${styles.active}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 11.2 12 4l8 7.2V20h-5v-5H9v5H4v-8.8Z" />
        </svg>
        <span className={styles.navLabel}>发现</span>
      </button>
      <button type="button" className={styles.navItem}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 18 9 12l3.5 3 7-9" />
          <path d="M15 6h4.5v4.5" />
        </svg>
        <span className={styles.navLabel}>自选</span>
      </button>
      <button type="button" className={styles.aiNav}>
        <span>✦</span>
        <small>问 AI</small>
      </button>
      <button type="button" className={styles.navItem}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 19V9h3v10H5Zm6 0V4h3v15h-3Zm6 0v-7h3v7h-3Z" />
        </svg>
        <span className={styles.navLabel}>行情</span>
      </button>
      <button type="button" className={styles.navItem}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c.6-3.5 3.1-5.5 7-5.5s6.4 2 7 5.5" />
        </svg>
        <span className={styles.navLabel}>我的</span>
      </button>
    </nav>
  )
}

