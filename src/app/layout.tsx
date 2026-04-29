import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Teak Store Co. | Custom Teak Sofas',
  description: 'Professional custom teak wood sofa craftsmanship for your home.',
  keywords: 'teak, sofa, custom furniture, wood furniture, handcrafted',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}