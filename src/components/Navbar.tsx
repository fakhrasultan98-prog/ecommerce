import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-blue-600">MyStore</h1>
        <nav className="space-x-6">
          <Link href="/" className="hover:text-blue-800 font-medium">
            Home
          </Link>
          <Link href="/about" className="hover:text-blue-800 font-medium">
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-800 font-medium">
            Contact
          </Link>
          <Link href="/cart" className="hover:text-blue-800 font-medium">
            Cart
          </Link>
        </nav>
      </div>
    </header>
  )
}
