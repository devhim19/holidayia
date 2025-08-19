import { NextResponse } from "next/server";
import all from "@/data/destinations.json";

function pickIdeas({ mood, budget, duration }: { mood: string; budget: string; duration: string }) {
  const filtered = all.filter(d => d.mood.includes(mood));
  const scored = filtered.map(d => ({
    d,
    score: (d.cost === budget ? 2 : 0) + (d.duration.includes(duration) ? 1 : 0)
  }));
  scored.sort((a,b)=>b.score-a.score);
  const top = scored.slice(0, 5).map(s => s.d);
  return top.map(d => ({
    destination: d.name,
    reasons: d.ideas,
    estBudget: d.cost === 'low' ? 'Budget-friendly' : d.cost === 'medium' ? 'Moderate' : 'Premium',
    affiliateLinks: [
      { label: "Flights", url: `https://www.skyscanner.net/transport/flights/?associateid=AFFILIATE_ID` },
      { label: "Hotels", url: `https://www.booking.com/?aid=AFFILIATE_ID` },
      { label: "Activities", url: `https://www.viator.com/?pid=AFFILIATE_ID` }
    ]
  }));
}

export async function POST(req: Request) {
  const body = await req.json();
  const { origin, mood, budget, duration } = body;
  // Simple heuristic; origin unused in demo but can shape pricing/providers
  const ideas = pickIdeas({ mood, budget, duration });
  return NextResponse.json({ ideas });
}
