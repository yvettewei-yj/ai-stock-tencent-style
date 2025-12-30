export interface Stock {
  name: string
  code: string
  price: string
  change: string
  volume?: string
  ytdChange?: string
  marketCap?: string
}

export interface StockList {
  id: number
  title: string
  description: string
  dailyChange: string
  monthlyChange: string
  stocks: Stock[]
  totalStocks: number
  type: 'trend' | 'concept' | 'food'
}

