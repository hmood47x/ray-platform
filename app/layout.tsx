import { ReactNode } from 'react'
import { Inter, Cairo } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter' 
})

const cairo = Cairo({ 
  subsets: ['arabic'], 
  variable: '--font-cairo' 
})

export const metadata = {
  title: 'منصة رأي | Ra\'y Platform',
  description: 'منصة الاستبيانات الذكية والتحليل المجتمعي',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${inter.variable} ${cairo.variable} font-arabic`}>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  )
}