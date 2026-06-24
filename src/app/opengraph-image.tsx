import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#070809",
          backgroundImage:
            "radial-gradient(circle at 25% 30%, rgba(16,163,127,0.35), transparent 45%)",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              backgroundColor: "#10A37F",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              color: "#fff",
              fontWeight: 700,
            }}
          >
            N
          </div>
          <span style={{ color: "#A1A1AA", fontSize: 28 }}>{siteConfig.location}</span>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 76,
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.1,
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 20, fontSize: 40, color: "#10A37F", fontWeight: 600 }}>
          {siteConfig.role}
        </div>
        <div style={{ marginTop: 24, fontSize: 30, color: "#A1A1AA" }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
