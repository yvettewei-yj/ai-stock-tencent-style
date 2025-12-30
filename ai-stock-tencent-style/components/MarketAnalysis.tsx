import styles from './MarketAnalysis.module.css'

export default function MarketAnalysis() {
  return (
    <div className={styles.marketAnalysis}>
      <div className={styles.referenceHeader}>
        <span>引用 2 篇资料作为参考</span>
        <span className={styles.dropdown}>▼</span>
      </div>
      <h2 className={styles.title}>市场解读</h2>
      <div className={styles.content}>
        <p>
          今日市场整体呈现震荡调整态势，上证指数下跌0.6%，创业板指下跌0.55%。
          贵金属板块表现强势，国际白银突破60美元/盎司，带动相关个股上涨。
          新能源车产业链延续强势，电池、充电桩等细分领域表现突出。
          科技成长板块估值修复，创业板PE为67倍，中证500PE为32倍。
        </p>
        <p>
          市场资金流向方面，北向资金净流入约15亿元，主要集中在科技和消费板块。
          成交量较前一交易日略有放大，市场情绪相对稳定。
        </p>
      </div>
    </div>
  )
}

