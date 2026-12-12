import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Lucas Becker Felisberto - Desenvolvedor Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const RING_TEXT = Array.from("LCS*BCKR*");
const RING_SIZE = 220;
const RADIUS = 86;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          background: "#191919",
          color: "#efefef",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            width: RING_SIZE,
            height: RING_SIZE,
          }}
        >
          {RING_TEXT.map((letter, i) => {
            const angle = (360 / RING_TEXT.length) * i;
            const rad = (angle * Math.PI) / 180;
            const cx = RING_SIZE / 2 + RADIUS * Math.sin(rad);
            const cy = RING_SIZE / 2 - RADIUS * Math.cos(rad);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: cx - 20,
                  top: cy - 20,
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#e06f45",
                  transform: `rotate(${angle}deg)`,
                }}
              >
                {letter}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 64, fontWeight: 300 }}>Lucas Becker Felisberto</div>
          <div style={{ fontSize: 36, color: "#9c9c9c" }}>
            Desenvolvedor Full Stack
          </div>
        </div>
      </div>
    ),
    size,
  );
}
