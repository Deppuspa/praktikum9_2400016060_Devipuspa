'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const navLinkClass = (path) =>
    pathname === path
      ? 'font-bold text-blue-600'
      : 'hover:text-blue-500'

  return (
    <nav className="p-4 bg-white shadow-md flex gap-4">
      <Link href="/" className={navLinkClass('/')}>
        Home
      </Link>

      <Link href="/blog" className={navLinkClass('/blog')}>
        Blog
      </Link>

      <Link href="/about" className={navLinkClass('/about')}>
        About
      </Link>
    </nav>
  )
}
