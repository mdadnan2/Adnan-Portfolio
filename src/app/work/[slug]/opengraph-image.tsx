import { ImageResponse } from "next/og";
import { projects } from "@/data/portfolio";

export const alt = "Mohammad Adnan — Full-Stack Developer case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type ImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CaseStudyOpengraphImage({ params }: ImageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  const title = project?.title ?? "Case Study";
  const subtitle = project?.subtitle ?? "Full-Stack Development";
  const tech = project?.tech.slice(0, 5).join(" · ") ?? "TypeScript · Node.js";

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
            top: "-160px",
            right: "-80px",
            width: "440px",
            height: "440px",
            borderRadius: "999px",
            background: "rgba(124,92,255,0.14)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "10px",
              background: "#7C5CFF",
              color: "#080A0C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            MA
          </div>
          <span style={{ color: "#9CA3AF", fontSize: "20px" }}>
            Mohammad Adnan · Case Study
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              color: "#7C5CFF",
              fontSize: "16px",
              letterSpacing: "4px",
              textTransform: "uppercase",
            }}
          >
            {project?.category ?? "Full-Stack"}
          </span>
          <span
            style={{
              marginTop: "18px",
              color: "#F5F5F5",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
            }}
          >
            {title}
          </span>
          <span style={{ marginTop: "12px", color: "#9CA3AF", fontSize: "30px" }}>
            {subtitle}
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
          <span style={{ color: "#9CA3AF", fontSize: "20px" }}>{tech}</span>
          <span style={{ color: "#7C5CFF", fontSize: "20px" }}>mdadnan.site</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
