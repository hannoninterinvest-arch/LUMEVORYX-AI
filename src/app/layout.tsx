import type { Metadata } from 'next'
import { Syne, Inter } from 'next/font/google'
import './globals.css'
const syne = Syne({ subsets: ['latin'], variable: '--font-syne', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
export const metadata: Metadata = { title: 'LUMEVORYX AI — Beyond Advertising', description: 'AI-powered advertising, immersive 3D content and digital display concepts. Tunis, Tunisia.' }
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className={syne.variable+' '+inter.variable+' dark'}><body>{children}</body></html> }