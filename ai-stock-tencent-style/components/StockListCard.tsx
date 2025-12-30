import { StockList } from '@/types'
import styles from './StockListCard.module.css'

interface StockListCardProps {
  list: StockList
}

export default function StockListCard({ list }: StockListCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>推荐股单: {list.title}</h3>
      </div>
      <p className={styles.description}>{list.description}</p>
      
      <div className={styles.listCard}>
        <div className={styles.listHeader}>
          <div className={styles.listTitle}>
            <span className={styles.badge}>精选</span>
            <span className={styles.listName}>{list.title}</span>
          </div>
          <div className={styles.listActions}>
            <button className={styles.favoriteBtn}>❤️</button>
            <span className={styles.favoriteText}>收藏股单</span>
          </div>
        </div>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>当日涨跌</span>
            <span className={styles.statValue}>{list.dailyChange}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>近一月涨跌</span>
            <span className={styles.statValue}>{list.monthlyChange}</span>
          </div>
        </div>
        
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <div className={styles.colStock}>股票</div>
            <div className={styles.colPrice}>最新价</div>
            <div className={styles.colChange}>涨跌幅</div>
            {list.type === 'trend' && <div className={styles.colVolume}>成交额</div>}
            {list.type === 'concept' && <div className={styles.colVolume}>年内涨幅</div>}
            {list.type === 'food' && <div className={styles.colVolume}>总市值</div>}
          </div>
          {list.stocks.map((stock, index) => (
            <div key={index} className={styles.tableRow}>
              <div className={styles.colStock}>
                <div className={styles.stockName}>{stock.name}</div>
                <div className={styles.stockCode}>{stock.code}</div>
              </div>
              <div className={styles.colPrice}>{stock.price}</div>
              <div className={styles.colChange}>
                <span className={styles.changePositive}>{stock.change}</span>
              </div>
              <div className={styles.colVolume}>
                {'volume' in stock && stock.volume}
                {'ytdChange' in stock && stock.ytdChange}
                {'marketCap' in stock && stock.marketCap}
              </div>
              <button className={styles.stockAction}>🔄</button>
            </div>
          ))}
        </div>
        
        <button className={styles.addAllBtn}>
          一键加自选({list.stocks.length})
        </button>
        
        <div className={styles.footer}>
          <span className={styles.totalStocks}>共{list.totalStocks}只股票 &gt;</span>
          <span className={styles.divider}>|</span>
          <span className={styles.simulate}>一键模拟交易 &gt;</span>
        </div>
      </div>
    </div>
  )
}

