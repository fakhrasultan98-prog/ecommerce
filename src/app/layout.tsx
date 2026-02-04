import './globals.css'
import { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
export const metadata = {
  title: 'My eCommerce Store',
  description: 'Next.js eCommerce website built with Tailwind CSS and TypeScript',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 font-sans">
        <header className="bg-white shadow-md">
          <div className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">MyStore</h1>
            <nav className="space-x-4">
              <a href="/" className="hover:text-blue-600">Home</a>
              <a href="/about" className="hover:text-blue-600">About</a>
              <a href="/contact" className="hover:text-blue-600">Contact</a>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-4">{children}</main>
        <footer className="bg-white mt-10 py-6 text-center text-gray-500">
          &copy; {new Date().getFullYear()} MyStore. All rights reserved.
        </footer>
      </body>
    </html>
  )
}
