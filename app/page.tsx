import AdSlot from "@/components/AdSlot";
import DealsGrid from "@/components/DealsGrid";
import IdeaForm from "@/components/IdeaForm";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <section className="container mt-10">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">Plan a quick, affordable holiday in minutes</h1>
            <p className="text-gray-700 mt-3">Tell us your mood and duration. We’ll suggest destinations, rough budgets, and one-click links to book.</p>
            <div className="mt-6 flex gap-3">
              <a href="#generator" className="button btn-primary">Try the Trip Generator</a>
              <a href="/deals" className="button">Browse Deals</a>
            </div>
          </div>
          <div className="card">
            <p className="text-sm text-gray-500 mb-2">Ad</p>
            <AdSlot slot="0000000001" />
          </div>
        </div>
      </section>

      <DealsGrid />

      <section className="container my-12">
        <div className="card">
          <p className="text-sm text-gray-500 mb-2">Ad</p>
          <AdSlot slot="0000000002" />
        </div>
      </section>

      <IdeaForm />

      <Newsletter />
    </>
  );
}
