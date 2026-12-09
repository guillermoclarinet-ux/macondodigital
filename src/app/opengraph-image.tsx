import { ImageResponse } from "next/og";

export const alt = "Macondo Digital · Vitrina e itinerario cultural del Magdalena";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0E3B2C",
          color: "#FBF4E5",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-140px",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background: "#F4B41A",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "180px",
            bottom: "-160px",
            width: "360px",
            height: "360px",
            borderRadius: "50%",
            border: "38px solid #D64F2E",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              width: "58px",
              height: "58px",
              borderRadius: "16px",
              background: "#F4B41A",
              color: "#0E3B2C",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
            }}
          >
            ☀
          </div>
          <div style={{ display: "flex", fontSize: "26px", letterSpacing: "2px", textTransform: "uppercase" }}>
            Macondo Cultural 2026 · Gobernación del Magdalena
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px", gap: "20px" }}>
          <div style={{ fontSize: "86px", lineHeight: 1.02, fontWeight: 700, display: "flex", flexWrap: "wrap" }}>
            Macondo Digital
          </div>
          <div style={{ fontSize: "36px", lineHeight: 1.25, color: "#F4B41A", display: "flex" }}>
            Vitrina e itinerario cultural del Magdalena
          </div>
        </div>

        <div style={{ display: "flex", fontSize: "24px", color: "#FBF4E5", opacity: 0.85 }}>
          Gestores · Artesanos · Músicos · Cocineros · Artistas · 30 municipios
        </div>
      </div>
    ),
    { ...size },
  );
}
