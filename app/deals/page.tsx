import DealsGrid from "@/components/DealsGrid";
import AdSlot from "@/components/AdSlot";

export const metadata = { title: "Deals — Holidayia" };

export default function DealsPage() {
  return (
    <div className="container my-10">
      <h1 className="text-2xl font-bold">Travel deals</h1>
      <p className="text-gray-600 mt-2">Curated discounts from flights, hotels, and activities. Some links are affiliates (at no extra cost).</p>
      <div className="my-6 card">
        <p className="text-sm text-gray-500 mb-2">Ad</p>
        <AdSlot slot="0000000003" />
      </div>
      <DealsGrid />
    </div>
  );
}
