import styles from './MarketAnalysis.module.css'

export default function MarketAnalysis() {
  return (
    <section className={styles.marketAnalysis}>
      <div className={styles.heading}>
        <div>
          <span className={styles.kicker}>MARKET BRIEF</span>
          <h2>市场温度计</h2>
        </div>
        <div className={styles.updated}>
          <span />
          更新于 10:50
        </div>
      </div>
      <div className={styles.grid}>
        <article className={styles.summary}>
          <div className={styles.aiLabel}>
            <span>✦</span> 元宝解读
          </div>
          <p>
            今日市场震荡整理，资金正在从高位题材向
            <strong> 贵金属、新能源车与科技成长 </strong>
            轮动。北向资金净流入约 15 亿元，成交活跃度温和回升。
          </p>
          <button type="button">查看完整解读 <span>→</span></button>
        </article>
        <div className={styles.signals}>
          <div className={styles.signalItem}>
            <div className={styles.signalIcon}>⌁</div>
            <div>
              <span>市场情绪</span>
              <strong>中性偏暖</strong>
            </div>
            <div className={styles.meter}><i /></div>
            <b>62</b>
          </div>
          <div className={styles.signalItem}>
            <div className={`${styles.signalIcon} ${styles.moneyIcon}`}>¥</div>
            <div>
              <span>北向资金</span>
              <strong>净流入</strong>
            </div>
            <em>+15.2 亿</em>
          </div>
          <div className={styles.signalItem}>
            <div className={`${styles.signalIcon} ${styles.hotIcon}`}>↑</div>
            <div>
              <span>领涨方向</span>
              <strong>贵金属</strong>
            </div>
            <em>+3.46%</em>
          </div>
        </div>
      </div>
    </section>
  )
}

