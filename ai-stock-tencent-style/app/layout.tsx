import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '元宝投研｜AI 市场洞察',
  description: '实时市场洞察、智能策略选股与 AI 投研问答',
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

