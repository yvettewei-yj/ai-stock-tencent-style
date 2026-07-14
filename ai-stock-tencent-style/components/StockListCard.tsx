'use client'

import { useState } from 'react'
import { StockList } from '@/types'
import styles from './StockListCard.module.css'

interface StockListCardProps {
  list: StockList
}

export default function StockListCard({ list }: StockListCardProps) {
  const [favorite, setFavorite] = useState(false)
  const [added, setAdded] = useState(false)
  const metricLabel = list.type === 'trend'
    ? '成交额'
    : list.type === 'concept'
      ? '年内涨幅'
      : '总市值'

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.badge}>AI 精选</span>
          <span className={styles.stockCount}>{list.totalStocks} 只股票</span>
        </div>
        <button
          type="button"
          onClick={() => setFavorite((value) => !value)}
          className={`${styles.favoriteBtn} ${favorite ? styles.favorited : ''}`}
          aria-label={favorite ? '取消收藏股单' : '收藏股单'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m12 4.2 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 4.2Z" />
          </svg>
        </button>
      </div>
      <h3 className={styles.title}>{list.title}</h3>
      <p className={styles.description}>{list.description}</p>

      <div className={styles.performance}>
        <div>
          <span>今日表现</span>
          <strong>{list.dailyChange}</strong>
        </div>
        <div>
          <span>近一月</span>
          <strong>{list.monthlyChange}</strong>
        </div>
        <div className={styles.sparkline}>
          <svg viewBox="0 0 90 38" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`area-${list.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff6048" stopOpacity=".24" />
                <stop offset="1" stopColor="#ff6048" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className={styles.area} fill={`url(#area-${list.id})`} d="M0 32 12 28 23 30 34 19 45 23 57 13 69 17 79 7 90 3V38H0Z" />
            <path className={styles.line} d="M0 32 12 28 23 30 34 19 45 23 57 13 69 17 79 7 90 3" />
          </svg>
        </div>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <span>股票</span>
          <span>最新价</span>
          <span>涨跌幅</span>
          <span>{metricLabel}</span>
        </div>
        {list.stocks.map((stock) => (
          <div key={stock.code} className={styles.tableRow}>
            <div className={styles.stock}>
              <strong>{stock.name}</strong>
              <span>{stock.code}</span>
            </div>
            <span className={styles.price}>{stock.price}</span>
            <span className={styles.change}>{stock.change}</span>
            <span className={styles.metric}>
              {'volume' in stock && stock.volume}
              {'ytdChange' in stock && stock.ytdChange}
              {'marketCap' in stock && stock.marketCap}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <button
          type="button"
          onClick={() => setAdded((value) => !value)}
          className={added ? styles.addedBtn : styles.addBtn}
        >
          {added ? '✓ 已加入自选' : `＋ 一键加自选 (${list.stocks.length})`}
        </button>
        <button type="button" className={styles.detailBtn} aria-label={`查看${list.title}详情`}>→</button>
      </div>
    </article>
  )
}

