import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "NexusPlan — Plan the event. Then let the plan change.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#E7E0FF",
          padding: "56px 72px",
          color: "#16213E",
          fontFamily: "system-ui, sans-serif",
          border: "8px solid #16213E",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "18px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              backgroundColor: "#FFC933",
              border: "3px solid #16213E",
              padding: "6px 14px",
            }}
          >
            Theme: Open Innovation
          </span>
          <span
            style={{
              backgroundColor: "#FF8FB1",
              border: "3px solid #16213E",
              padding: "6px 14px",
            }}
          >
            Track 06 — AI Event Planning Agent
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "68px", fontWeight: 800 }}>
              <span>Nexus</span>
              <span
                style={{
                  backgroundColor: "#6C4DFF",
                  color: "#FFFDF7",
                  border: "4px solid #16213E",
                  padding: "2px 18px",
                  boxShadow: "6px 6px 0 #16213E",
                }}
              >
                Plan
              </span>
            </div>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 700,
                color: "#16213E",
                maxWidth: "700px",
                lineHeight: 1.35,
                backgroundColor: "#FFFDF7",
                border: "3px solid #16213E",
                padding: "14px 20px",
                boxShadow: "5px 5px 0 #16213E",
              }}
            >
              Plan the event. Then let the plan change.
            </div>
          </div>

          {/* Orbit Mark */}
          <div
            style={{
              width: "220px",
              height: "220px",
              borderRadius: "50%",
              backgroundColor: "#FFFDF7",
              border: "4px solid #16213E",
              boxShadow: "6px 6px 0 #16213E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "160px",
                height: "160px",
                borderRadius: "50%",
                border: "3px dashed #16213E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "104px",
                  height: "104px",
                  borderRadius: "50%",
                  border: "3px solid #2EC4B6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    backgroundColor: "#FFC933",
                    border: "3px solid #16213E",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "16px", fontSize: "16px", fontWeight: 700 }}>
            <span style={{ backgroundColor: "#2EC4B6", border: "3px solid #16213E", padding: "6px 12px" }}>
              01 OBSERVE
            </span>
            <span style={{ backgroundColor: "#FFC933", border: "3px solid #16213E", padding: "6px 12px" }}>
              02 REASON
            </span>
            <span style={{ backgroundColor: "#FF8FB1", border: "3px solid #16213E", padding: "6px 12px" }}>
              03 ACT
            </span>
            <span style={{ backgroundColor: "#4CC9F0", border: "3px solid #16213E", padding: "6px 12px" }}>
              04 VERIFY
            </span>
          </div>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>
            Amogh Mani Tripathi · Arnav Mukharji
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
