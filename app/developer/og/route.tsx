import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The villa site's light colours: warm ground, dark ink, bronze accent.
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f7f4ec",
          color: "#1f1c18",
          padding: 72,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>
          SAHAN SACHINTHA
        </div>
        <div style={{ marginTop: 28, fontSize: 40, color: "#5a554d" }}>
          Full-stack engineer · Next.js, TypeScript, React
        </div>
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#80612a",
          }}
        >
          <span>sahansachintha.vercel.app</span>
          <span>lakeviewtangalle.com/developer</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
