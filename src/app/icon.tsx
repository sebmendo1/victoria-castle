import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderRadius: 6,
          color: "rgba(0, 0, 0, 0.93)",
          fontSize: 18,
          fontWeight: 500,
          fontFamily: "sans-serif",
          letterSpacing: "-0.01em",
        }}
      >
        V
      </div>
    ),
    { ...size },
  );
}
