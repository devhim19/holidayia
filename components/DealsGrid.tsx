import deals from '@/data/deals.json';

export default function DealsGrid() {
  return (
    <section className="container my-10">
      <h2 className="text-xl font-semibold mb-4">Today’s top deals</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {deals.map((d, i) => (
          <a key={i} href={d.url} target="_blank" rel="noopener" className="card no-underline hover:shadow-md transition">
            <div className="text-sm text-gray-500">{d.validTill ? `Valid till ${d.validTill}` : 'Limited time'}</div>
            <div className="text-lg font-semibold mt-1">{d.title}</div>
            <div className="text-sky-700 font-medium mt-2">{d.price}</div>
            <div className="text-xs text-gray-500 mt-2">{d.note}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
