import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
export const alt = `${profile.name} / ${profile.alias} — Software engineering, frontend development and research`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#101114",
        color: "#f0f1f3",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "72px 80px",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, letterSpacing: "-1px" }}>
        webhav0cx<span style={{ color: "#628bff" }}>.</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          letterSpacing: "-4px",
          lineHeight: 1.1,
        }}
      >
        <span>Engineering ideas into</span>
        <span>
          reliable digital experiences
          <span style={{ color: "#628bff" }}>.</span>
        </span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 20,
          color: "#a4a7b0",
          borderTop: "1px solid #32343c",
          paddingTop: 26,
        }}
      >
        {profile.name.toUpperCase()} / SOFTWARE ENGINEERING / FRONTEND /
        RESEARCH
      </div>
    </div>,
    size,
  );
}
