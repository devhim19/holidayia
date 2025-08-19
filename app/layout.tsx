import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Holidayia — Simple travel ideas & deals",
  description: "Holidayia helps you find simple, quick trips with curated deals and a no-nonsense generator. Be spontaneous without the fuss.",
  metadataBase: new URL("https://www.holidayia.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Holidayia — Simple travel ideas & deals",
    description: "Find quick trips, curated deals, and plan in minutes.",
    url: "https://www.holidayia.com",
    siteName: "Holidayia",
    images: [{ url: "/logo.svg", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX'}`}
          crossOrigin="anonymous"
        ></script>
        {/* Google Analytics (optional) */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}></script>
            <script dangerouslySetInnerHTML={{__html:`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `}} />
          </>
        )}
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
