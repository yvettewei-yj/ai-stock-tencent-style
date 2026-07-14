import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button className={styles.brand} type="button" aria-label="元宝投研首页">
          <span className={styles.logo}>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d="M7 20.5 12.2 15l4 3.2L24.5 9" />
              <path d="M19.5 9h5v5" />
            </svg>
          </span>
          <span className={styles.brandText}>
            <strong>元宝投研</strong>
            <small>腾讯微证券</small>
          </span>
        </button>
        <nav className={styles.desktopNav} aria-label="主导航">
          <button type="button" className={styles.active}>发现</button>
          <button type="button">行情</button>
          <button type="button">自选</button>
          <button type="button">策略</button>
        </nav>
        <div className={styles.actions}>
          <button type="button" className={styles.searchBtn} aria-label="搜索股票">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.5" />
              <path d="m16 16 4.2 4.2" />
            </svg>
            <span>搜索股票 / 代码</span>
            <kbd>⌘ K</kbd>
          </button>
          <button type="button" className={styles.notification} aria-label="通知">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8h18c0-1-3-1-3-8ZM10 21h4" />
            </svg>
            <i />
          </button>
          <button type="button" className={styles.avatar} aria-label="个人中心">Y</button>
        </div>
      </div>
    </header>
  )
}

