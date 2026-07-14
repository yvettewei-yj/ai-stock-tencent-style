'use client'

import { FormEvent, useState } from 'react'
import Header from '@/components/Header'
import MarketAnalysis from '@/components/MarketAnalysis'
import StockListCard from '@/components/StockListCard'
import BottomNav from '@/components/BottomNav'
import styles from './page.module.css'

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('全部')
  const [query, setQuery] = useState('')
  const [sentQuery, setSentQuery] = useState('')

  const stockLists = [
    {
      id: 1,
      title: '上升趋势股单',
      description: '筛选均线多头排列，且收盘价创 60 日新高的个股',
      dailyChange: '+0.43%',
      monthlyChange: '+9.74%',
      stocks: [
        { name: '航宇微', code: '300053', price: '12.45', change: '+7.75%', volume: '17.94亿' },
        { name: '建霖家居', code: '603408', price: '8.92', change: '+5.23%', volume: '3.21亿' },
        { name: '浙江鼎力', code: '603338', price: '45.60', change: '+4.56%', volume: '8.76亿' },
      ],
      totalStocks: 30,
      type: 'trend' as const,
    },
    {
      id: 2,
      title: '太空算力概念股单',
      description: '聚焦太空算力相关概念，关注卫星通信、航天科技等细分领域',
      dailyChange: '+2.15%',
      monthlyChange: '+15.32%',
      stocks: [
        { name: '四川金顶', code: '600678', price: '6.78', change: '+9.87%', ytdChange: '+45.23%' },
        { name: '中科星图', code: '688568', price: '56.32', change: '+6.54%', ytdChange: '+38.91%' },
        { name: '中国卫通', code: '601698', price: '12.34', change: '+4.32%', ytdChange: '+28.67%' },
      ],
      totalStocks: 25,
      type: 'concept' as const,
    },
    {
      id: 3,
      title: '沙县小吃概念股单',
      description: '关注餐饮连锁、食品加工等相关概念股',
      dailyChange: '+1.23%',
      monthlyChange: '+8.45%',
      stocks: [
        { name: '安记食品', code: '603696', price: '9.87', change: '+3.21%', marketCap: '23.45亿' },
        { name: '朱老六', code: '831726', price: '5.43', change: '+2.15%', marketCap: '12.34亿' },
        { name: '丽人丽妆', code: '605136', price: '18.76', change: '+1.89%', marketCap: '45.67亿' },
      ],
      totalStocks: 18,
      type: 'food' as const,
    },
  ]

  const filters = ['全部', '趋势机会', '热门概念', '消费观察']
  const filteredLists = activeFilter === '全部'
    ? stockLists
    : stockLists.filter((list) => {
        if (activeFilter === '趋势机会') return list.type === 'trend'
        if (activeFilter === '热门概念') return list.type === 'concept'
        return list.type === 'food'
      })

  const submitQuery = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = query.trim()
    if (!value) return
    setSentQuery(value)
    setQuery('')
  }

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              <span className={styles.liveDot} />
              AI 投研助手 · 盘中
            </div>
            <h1>
              早上好，今天想
              <br />
              <span>看点什么？</span>
            </h1>
            <p>基于实时市场数据，帮你更快发现值得关注的投资线索。</p>
          </div>
          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.orbit} />
            <div className={styles.aiMark}>AI</div>
            <svg viewBox="0 0 128 64" className={styles.heroChart}>
              <path d="M4 52 C18 47 21 55 34 43 S51 46 64 31 S82 38 94 21 S112 24 124 8" />
            </svg>
          </div>
        </section>

        <section className={styles.indexGrid} aria-label="主要指数">
          <div className={styles.indexCard}>
            <div><span>上证指数</span><small>SH</small></div>
            <strong>3,386.32</strong>
            <p className={styles.down}>−0.60% <span>−20.47</span></p>
          </div>
          <div className={styles.indexCard}>
            <div><span>创业板指</span><small>SZ</small></div>
            <strong>2,213.41</strong>
            <p className={styles.down}>−0.55% <span>−12.30</span></p>
          </div>
          <div className={styles.indexCard}>
            <div><span>恒生科技</span><small>HK</small></div>
            <strong>4,568.73</strong>
            <p className={styles.up}>+0.82% <span>+37.18</span></p>
          </div>
        </section>

        <MarketAnalysis />

        <section className={styles.recommendations}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionKicker}>AI PICKS</span>
              <h2>今日精选策略</h2>
            </div>
            <button type="button" className={styles.refreshBtn} aria-label="刷新推荐">
              <span>↻</span> 刷新
            </button>
          </div>
          <div className={styles.filters}>
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={activeFilter === filter ? styles.activeFilter : ''}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className={styles.stockGrid}>
            {filteredLists.map((list) => (
              <StockListCard key={list.id} list={list} />
            ))}
          </div>
        </section>

        <section className={styles.askSection}>
          <div className={styles.askHeading}>
            <div className={styles.sparkle}>✦</div>
            <div>
              <span>问问元宝</span>
              <h2>还有什么想了解？</h2>
            </div>
          </div>
          {sentQuery && (
            <div className={styles.sentMessage}>
              已收到“{sentQuery}”，元宝正在整理相关市场信息。
            </div>
          )}
          <div className={styles.suggestionChips}>
            <button type="button" onClick={() => setQuery('贵金属板块近期有哪些政策影响？')}>
              贵金属政策影响 <span>↗</span>
            </button>
            <button type="button" onClick={() => setQuery('新能源车产业链有哪些技术突破？')}>
              新能源车产业链 <span>↗</span>
            </button>
            <button type="button" onClick={() => setQuery('科技成长板块估值为什么修复？')}>
              科技成长估值 <span>↗</span>
            </button>
          </div>
          <form className={styles.inputArea} onSubmit={submitQuery}>
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="输入你的投资问题…"
              className={styles.messageInput}
              aria-label="输入投资问题"
            />
            <button type="button" className={styles.voiceBtn} aria-label="语音输入">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v4M9 21h6" />
              </svg>
            </button>
            <button type="submit" className={styles.sendBtn} aria-label="发送问题">↑</button>
          </form>
          <p className={styles.disclaimer}>AI 生成内容仅供参考，不构成任何投资建议。市场有风险，投资需谨慎。</p>
        </section>
      </main>
      <BottomNav />
    </div>
  )
}

