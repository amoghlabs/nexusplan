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
          backgroundColor: "#0B0D12",
          padding: "60px 80px",
          color: "#F7F8FB",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "16px",
            color: "#35E0D1",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          <span>NEURAL NEXUS</span>
          <span style={{ color: "#253040" }}>/</span>
          <span>ASCENDANT AGENTS TRACK 06</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                fontSize: "64px",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              NexusPlan
            </div>
            <div
              style={{
                fontSize: "28px",
                color: "#8D96A8",
                maxWidth: "700px",
                lineHeight: 1.4,
              }}
            >
              Plan the event. Then let the plan change.
            </div>
          </div>

          {/* Concentric Orbit Mark */}
          <div
            style={{
              width: "220px",
              height: "220px",
              borderRadius: "50%",
              border: "2px solid rgba(53, 224, 209, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "164px",
                height: "164px",
                borderRadius: "50%",
                border: "2px dashed rgba(255, 177, 90, 0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "110px",
                  height: "110px",
                  borderRadius: "50%",
                  border: "2px solid rgba(242, 108, 255, 0.55)",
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
                    backgroundColor: "rgba(99, 230, 190, 0.16)",
                    border: "2px solid #63E6BE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      backgroundColor: "#35E0D1",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "14px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
          }}
        >
          <span style={{ color: "#35E0D1" }}>01 OBSERVE</span>
          <span style={{ color: "#FFB15A" }}>02 REASON</span>
          <span style={{ color: "#F26CFF" }}>03 ACT</span>
          <span style={{ color: "#63E6BE" }}>04 VERIFY</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
