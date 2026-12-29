import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Raphael Diniz Consultoria de Software, em Belo Horizonte e região";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0f3d27",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: "#9fdcb8",
            marginBottom: 20,
          }}
        >
          Raphael Diniz Consultoria de Software
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: "#ffffff",
            marginBottom: 24,
            lineHeight: 1.1,
          }}
        >
          Troque a planilha por um sistema feito para a sua empresa
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#cfe5d8",
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          Sistemas, automação e sites para empresas de Belo Horizonte e região, e a distância para todo o Brasil
        </div>
      </div>
    ),
    { ...size }
  );
}
