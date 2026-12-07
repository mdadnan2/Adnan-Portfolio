import { ImageResponse } from "next/og";

export const alt = "Mohammad Adnan — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#151614", color: "#F4F2EC", padding: "64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#E8B64E", color: "#151614", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: 700 }}>MA</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "22px", fontWeight: 600 }}>Mohammad Adnan</span>
            <span style={{ color: "#E8B64E", fontSize: "15px", marginTop: "5px" }}>Full-Stack Developer</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.05 }}>Scalable full-stack products.</span>
          <span style={{ color: "#E8B64E", fontSize: "68px", fontWeight: 700, lineHeight: 1.05 }}>Backend depth. AI built in.</span>
          <span style={{ marginTop: "28px", color: "#B8B7AF", fontSize: "24px" }}>Node.js · TypeScript · Next.js · NestJS · PostgreSQL · AWS</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #414138", paddingTop: "22px" }}>
          <span style={{ color: "#B8B7AF", fontSize: "20px" }}>mdadnan.site</span>
          <span style={{ color: "#E8B64E", fontSize: "20px" }}>3+ years · Full-Stack · GenAI · Cloud</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
