import { ImageResponse } from "next/og";

import { profileConfig } from "@/config/profile";

export const alt = "Loïc Lecointe, développeur web full stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#ffffff",
        color: "#1b2436",
      }}
    >
      <div style={{ fontSize: 104, lineHeight: 1 }}>{profileConfig.name}</div>
      <div
        style={{
          width: 72,
          height: 6,
          background: "#c98a1b",
          margin: "40px 0",
        }}
      />
      <div style={{ fontSize: 46 }}>{profileConfig.role}</div>
      <div style={{ fontSize: 30, color: "#586377", marginTop: 24 }}>
        Next.js · React · TypeScript · C# / .NET
      </div>
    </div>,
    size,
  );
}
