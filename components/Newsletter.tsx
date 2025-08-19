'use client';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle'|'loading'|'done'|'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email })});
      if (res.ok) setStatus('done'); else setStatus('error');
    } catch (e) { setStatus('error'); }
  };

  return (
    <section id="newsletter" className="container my-16">
      <div className="card">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">Get weekly travel deals</h2>
            <p className="text-gray-600 text-sm">No spam. Just 5–7 curated offers and new trip ideas.</p>
          </div>
          <form onSubmit={submit} className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
            <button className="button btn-primary" disabled={status==='loading'}>
              {status === 'loading' ? 'Subscribing...' : status === 'done' ? 'Subscribed' : 'Subscribe'}
            </button>
          </form>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          We use Buttondown/Mailchimp if configured; otherwise this stores to log (for demo).
        </p>
      </div>
    </section>
  );
}
