import { ImageResponse } from "next/og";

export const alt = "Marzuk Haider Chowdhury, Accounts Payable and Accounting Professional";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview card shown when the portfolio is shared on LinkedIn, email or chat.
export default function OpengraphImage() {
  const tools = ["QuickBooks", "Xero", "SAP", "Dynamics 365", "Excel"];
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
          background: "linear-gradient(135deg, #064148 0%, #0e4f54 55%, #115e59 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#b88a3e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            MC
          </div>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#cdeae6" }}>
            Accounting Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Marzuk Haider Chowdhury</div>
          <div style={{ marginTop: 18, fontSize: 36, color: "#f3e3c3" }}>
            Accounts Payable &amp; Accounting Professional
          </div>
          <div style={{ marginTop: 14, fontSize: 28, color: "#d7efeb" }}>
            8+ years in AP, reconciliations and bookkeeping · Coquitlam, BC
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {tools.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "2px solid rgba(255,255,255,0.35)",
                fontSize: 24,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
