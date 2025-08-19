'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/deals', label: 'Deals' },
  { href: '/#generator', label: 'Trip Ideas' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="border-b border-gray-200 bg-white/70 backdrop-blur sticky top-0 z-50">
      <div className="container flex items-center justify-between py-3 gap-4">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <Image src="/logo.svg" width={120} height={30} alt="Holidayia" priority />
          <span className="sr-only">Holidayia</span>
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          {nav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 rounded-lg no-underline ${pathname === item.href ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/#newsletter" className="button">Subscribe</Link>
        </nav>
      </div>
    </header>
  );
}
