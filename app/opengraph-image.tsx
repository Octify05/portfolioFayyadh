import { ImageResponse } from "next/og";

export const alt = "M. Fayyadh Abdurrahman, Young Founder & Entrepreneur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0d1b2a",
          color: "#f4f1de",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#d4c4a8" }}>Young Founder & Entrepreneur</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, lineHeight: 1 }}>
          <span style={{ color: "#d4c4a8" }}>M. Fayyadh</span>
          <span>Abdurrahman</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#778d7a" }}>Technology meets Business. Ideas turn into Impact.</div>
      </div>
    ),
    size,
  );
}
