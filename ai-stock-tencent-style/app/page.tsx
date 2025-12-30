'use client'

import Header from '@/components/Header'
import MarketAnalysis from '@/components/MarketAnalysis'
import StockListCard from '@/components/StockListCard'
import BottomNav from '@/components/BottomNav'
import styles from './page.module.css'

export default function Home() {
  const stockLists = [
    {
      id: 1,
      title: '上升趋势股单',
      description: '寻找处于多头排列, 且收盘价创出60日新高的个股',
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

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <MarketAnalysis />
        {stockLists.map((list) => (
          <StockListCard key={list.id} list={list} />
        ))}
        <div className={styles.disclaimer}>
          <p>内容由AI模型生成,不构成投资建议。请咨询投资顾问后再操作。</p>
        </div>
        <div className={styles.feedback}>
          <div className={styles.feedbackIcons}>
            <button className={styles.feedbackBtn}>👍</button>
            <button className={styles.feedbackBtn}>👎</button>
            <button className={styles.feedbackBtn}>📤</button>
          </div>
        </div>
        <div className={styles.suggestions}>
          <h3 className={styles.suggestionsTitle}>你可能还想问:</h3>
          <ul className={styles.suggestionsList}>
            <li>贵金属板块近期有哪些政策影响</li>
            <li>新能源车产业链技术突破有哪些</li>
            <li>科技成长板块估值修复原因是什么</li>
          </ul>
          <div className={styles.inputArea}>
            <input
              type="text"
              placeholder="发消息或按住说话"
              className={styles.messageInput}
            />
            <button className={styles.micBtn}>🎤</button>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}

