'use client';
import { useEffect } from 'react';

type Props = {
  slot: string;
  style?: React.CSSProperties;
  format?: string; // 'auto'
  responsive?: boolean;
};

export default function AdSlot({ slot, style, format='auto', responsive=true }: Props) {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  }, []);
  return (
    <ins className="adsbygoogle"
      style={style || { display: 'block' }}
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-XXXXXXXXXXXXXXXX"}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={responsive ? "true" : "false"} />
  );
}
