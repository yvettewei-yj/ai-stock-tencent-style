import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '腾讯微证券 - 问元宝',
  description: 'AI股票推荐平台',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}

