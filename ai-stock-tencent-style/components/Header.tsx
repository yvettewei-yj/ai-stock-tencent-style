import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <span className={styles.time}>10:50</span>
        <div className={styles.statusBar}>
          <span className={styles.signal}>📶</span>
          <span className={styles.battery}>81% 🔋</span>
        </div>
      </div>
      <div className={styles.navBar}>
        <div className={styles.logoSection}>
          <span className={styles.logoIcon}>📈</span>
          <h1 className={styles.title}>腾讯微证券</h1>
        </div>
        <button className={styles.toggleBtn}>⚙️</button>
      </div>
      <div className={styles.searchBar}>
        <div className={styles.searchInput}>
          <span className={styles.searchLabel}>问元宝</span>
          <span className={styles.dropdownIcon}>▼</span>
          <button className={styles.clearBtn}>✕</button>
        </div>
        <button className={styles.actionBtn}>今天买什么</button>
      </div>
    </header>
  )
}

