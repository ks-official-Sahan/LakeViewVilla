import Script from "next/script";

// Microsoft Clarity (heatmaps and session recordings). Production only, so
// local and preview sessions are not recorded.
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "zmkvf3afn0";

export function Clarity() {
  if (process.env.NODE_ENV !== "production") return null;
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
    </Script>
  );
}
