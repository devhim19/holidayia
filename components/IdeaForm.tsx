'use client';
import { useState } from 'react';

type Idea = {
  destination: string;
  reasons: string[];
  estBudget: string;
  affiliateLinks: { label: string; url: string }[];
};

export default function IdeaForm() {
  const [origin, setOrigin] = useState('Delhi');
  const [mood, setMood] = useState('beach');
  const [budget, setBudget] = useState('medium');
  const [duration, setDuration] = useState('weekend');
  const [ideas, setIdeas] = useState<Idea[]|null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setIdeas(null);
    const res = await fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ origin, mood, budget, duration })
    });
    const data = await res.json();
    setIdeas(data.ideas);
    setLoading(false);
  };

  return (
    <section id="generator" className="container my-16">
      <div className="card">
        <h2 className="text-xl font-semibold mb-3">Find your next trip</h2>
        <form onSubmit={submit} className="grid md:grid-cols-4 gap-3">
          <input value={origin} onChange={e=>setOrigin(e.target.value)} placeholder="Origin city (e.g., Delhi)" />
          <select value={mood} onChange={e=>setMood(e.target.value)}>
            <option value="beach">Beach</option>
            <option value="adventure">Adventure</option>
            <option value="relax">Relax</option>
            <option value="culture">Culture</option>
            <option value="mountains">Mountains</option>
            <option value="family">Family</option>
            <option value="luxury">Luxury</option>
          </select>
          <select value={budget} onChange={e=>setBudget(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <select value={duration} onChange={e=>setDuration(e.target.value)}>
            <option value="weekend">Weekend</option>
            <option value="1 week">1 week</option>
            <option value="1-2 weeks">1–2 weeks</option>
          </select>
          <button className="button btn-primary col-span-full md:col-span-1">Generate</button>
        </form>

        {loading && <div className="mt-6 text-sm text-gray-600">Crunching ideas…</div>}

        {ideas && (
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {ideas.map((idea, idx) => (
              <div key={idx} className="card">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">{idea.destination}</h3>
                  <span className="text-xs bg-gray-100 rounded px-2 py-1">{idea.estBudget}</span>
                </div>
                <ul className="mt-2 list-disc ml-5 text-sm text-gray-700">
                  {idea.reasons.map((r,i)=>(<li key={i}>{r}</li>))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {idea.affiliateLinks.map((l,i)=>(
                    <a key={i} href={l.url} target="_blank" rel="noopener" className="button">{l.label}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
