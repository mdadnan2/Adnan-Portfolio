import { ImageResponse } from "next/og";

export const alt = "Mohammad Adnan — Full-Stack Developer";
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
          justifyContent: "space-between",
          background: "#080A0C",
          padding: "64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-140px",
            right: "-100px",
            width: "460px",
            height: "460px",
            borderRadius: "999px",
            background: "rgba(124,92,255,0.16)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-220px",
            left: "20%",
            width: "420px",
            height: "420px",
            borderRadius: "999px",
            background: "rgba(124,92,255,0.07)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "10px",
              background: "#7C5CFF",
              color: "#080A0C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            MA
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#FFFFFF", fontSize: "22px", fontWeight: 600 }}>
              Mohammad Adnan
            </span>
            <span
              style={{
                color: "#7C5CFF",
                fontSize: "13px",
                letterSpacing: "4px",
                textTransform: "uppercase",
              }}
            >
              Full-Stack Developer
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              color: "#F5F5F5",
              fontSize: "70px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            Scalable full-stack products.
          </span>
          <span
            style={{
              color: "#7C5CFF",
              fontSize: "70px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            Backend depth. AI built in.
          </span>
          <span style={{ marginTop: "28px", color: "#9CA3AF", fontSize: "24px" }}>
            Node.js · TypeScript · Next.js · NestJS · PostgreSQL · AWS
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "22px",
          }}
        >
          <span style={{ color: "#9CA3AF", fontSize: "20px" }}>mdadnan.site</span>
          <span style={{ color: "#7C5CFF", fontSize: "20px" }}>
            3+ years · Full-Stack · GenAI · Cloud
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
