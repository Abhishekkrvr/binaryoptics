import { ImageResponse } from "next/og";
export const alt = "Binary Optics - Sunglasses & Eyeglasses online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#ffffff", color: "#0a0a0a" }}>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>Binary Optics</div>
        <div style={{ display: "flex", fontSize: 128, fontWeight: 700, lineHeight: 0.95, letterSpacing: -5 }}>Frames made for your face.</div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ display: "flex", background: "#1e45fb", color: "#cdf22b", padding: "14px 30px", borderRadius: 99, fontSize: 30 }}>Sunglasses</div>
          <div style={{ display: "flex", background: "#cdf22b", padding: "14px 30px", borderRadius: 99, fontSize: 30 }}>Eyeglasses</div>
        </div>
      </div>
    ),
    size
  );
}
