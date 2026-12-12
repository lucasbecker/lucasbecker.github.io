import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#191919",
          color: "#e06f45",
          fontSize: 290,
          fontWeight: 900,
          paddingTop: 115,
          paddingLeft: 0,
        }}
      >
        *
      </div>
    ),
    size,
  );
}
