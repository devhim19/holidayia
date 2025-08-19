import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200">
      <div className="container py-10 grid gap-6 md:grid-cols-4 text-sm">
        <div>
          <div className="font-semibold mb-2">Holidayia</div>
          <p className="text-gray-600">Simple travel ideas, handpicked deals, and tools to plan your next break.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Explore</div>
          <ul className="space-y-2">
            <li><Link href="/deals">Deals</Link></li>
            <li><a href="#generator">Trip Idea Generator</a></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Legal</div>
          <ul className="space-y-2">
            <li><Link href="/terms">Terms</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Monetization</div>
          <ul className="space-y-2">
            <li>AdSense enabled</li>
            <li>Affiliate links used</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Holidayia. All rights reserved.
      </div>
    </footer>
  );
}
