import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Anand Sarolkar | 2026";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px",
          color: "#f5f2e8",
          background:
            "radial-gradient(circle at 80% 20%, #253773 0, transparent 36%), linear-gradient(135deg, #05070a 0%, #101a2b 58%, #173f38 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Portfolio / 2026
          </span>
          <span style={{ color: "#7af7c4", fontSize: 22 }}>
            India
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              color: "#7af7c4",
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            Between worlds
          </span>
          <span
            style={{
              fontSize: 104,
              lineHeight: 0.9,
              fontWeight: 800,
              letterSpacing: -7,
            }}
          >
            ANAND
            <br />
            SAROLKAR
          </span>
        </div>
        <div style={{ fontSize: 24, color: "#aeb8c7" }}>
          Code · travel · anime · music · everything else
        </div>
      </div>
    ),
    size,
  );
}
