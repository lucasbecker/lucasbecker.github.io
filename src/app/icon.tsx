import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Favicon: o asterisco do texto circular da tela inicial.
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
          background: "#191919",
          borderRadius: "50%",
          color: "#e06f45",
          fontSize: 52,
          fontWeight: 900,
          paddingTop: 22,
          paddingLeft: 2,
        }}
      >
        *
      </div>
    ),
    size,
  );
}
