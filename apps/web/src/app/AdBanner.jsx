import { useEffect, useRef } from "react";

// Replace "ca-pub-XXXXXXXX" with your real AdSense publisher ID
// and the data-ad-slot with your real ad unit slot ID
export default function AdBanner({ style = {} }) {
  const adRef = useRef(false);

  useEffect(() => {
    if (adRef.current) return;
    adRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, []);

  return (
    <div style={{ textAlign: "center", margin: "16px 0", ...style }}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-6411504152179716"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
