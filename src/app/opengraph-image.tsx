import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card, inherited by every route without its own image. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#14181F",
          color: "#F1EDE3",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#7B8299", textTransform: "uppercase" }}>
          {site.title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: -3,
            maxWidth: 940,
          }}
        >
          I build AI systems that actually ship.
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 30 }}>
          <div style={{ display: "flex", fontWeight: 700 }}>{site.name}</div>
          <div style={{ display: "flex", color: "#7B8299", fontSize: 24 }}>huzaifahabib.com</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
