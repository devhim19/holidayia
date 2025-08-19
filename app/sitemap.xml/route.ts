import { NextResponse } from "next/server";

export function GET() {
  const urls = [
    "/", "/deals", "/about", "/privacy", "/terms"
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `<url><loc>https://www.holidayia.com${u}</loc></url>`).join('\n')}
</urlset>`;
  return new NextResponse(body, { headers: { "Content-Type": "application/xml" } });
}
