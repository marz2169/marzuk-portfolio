import { ImageResponse } from "next/og";

export const alt = "Marzuk Haider Chowdhury, Applied AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview card for /engineering (LinkedIn Featured, chats, email).
export default function EngineeringOgImage() {
  const stats = [
    ["1,265", "commits"],
    ["290+", "tests"],
    ["65.6→20.6%", "after QLoRA"],
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0a0a10",
          backgroundImage:
            "linear-gradient(rgba(94,234,212,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.10) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#5eead4" }}>
          MARZUK HAIDER CHOWDHURY · APPLIED AI ENGINEER
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1 }}>THE MODEL PROPOSES.</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, color: "#5eead4" }}>THE CODE DECIDES.</div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#cbd5e1" }}>
            WriteHumanly: a production LLM SaaS built solo
          </div>
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {stats.map(([v, l]) => (
            <div
              key={l}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "14px 22px",
                border: "2px solid rgba(94,234,212,0.45)",
                borderRadius: 14,
              }}
            >
              <div style={{ fontSize: 34, fontWeight: 800, color: "#5eead4" }}>{v}</div>
              <div style={{ fontSize: 18, color: "#94a3b8" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
