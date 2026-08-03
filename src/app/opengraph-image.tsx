import { ImageResponse } from "next/og";
import { siteContent } from "@/content/site-content";

export const alt = "Victoria Castle — Product Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const { intro } = siteContent;

  return new ImageResponse(
    (
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: "rgba(0, 0, 0, 0.6)",
            textTransform: "lowercase",
            letterSpacing: "0.01em",
          }}
        >
          product marketing
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 500,
            color: "rgba(0, 0, 0, 0.93)",
            marginTop: 16,
            letterSpacing: "-0.01em",
            maxWidth: 900,
            lineHeight: 1.2,
          }}
        >
          {intro.greeting}
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 400,
            color: "rgba(0, 0, 0, 0.6)",
            marginTop: 24,
            maxWidth: 720,
            lineHeight: 1.5,
            letterSpacing: "-0.01em",
          }}
        >
          {intro.paragraphs[0]}
        </div>
      </div>
    ),
    { ...size },
  );
}
