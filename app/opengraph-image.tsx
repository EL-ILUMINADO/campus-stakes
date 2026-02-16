import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = "Campus Stakes - Social Betting for Universities";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Image generation
export default async function Image() {
  return new ImageResponse(
    // ImageResponse JSX element
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#09090b", // zinc-950
        backgroundImage: "linear-gradient(to bottom right, #09090b, #18181b)",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "50px",
          left: "50px",
          fontSize: "24px",
          fontWeight: "bold",
          color: "#a1a1aa", // zinc-400
        }}
      >
        The Pot
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 100,
          fontWeight: 900,
          lineHeight: 1,
          marginBottom: 20,
          letterSpacing: "-0.05em",
        }}
      >
        <span>CAMPUS</span>
        <span style={{ color: "#22c55e", marginLeft: "10px" }}>STAKES</span>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 32,
          color: "#a1a1aa", // zinc-400
          marginTop: 20,
          textAlign: "center",
          maxWidth: "80%",
        }}
      >
        The #1 Social Betting Platform for Nigerian Universities
      </div>

      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          right: "40px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "20px",
          color: "#22c55e",
        }}
      >
        <div
          style={{
            width: 15,
            height: 15,
            borderRadius: "50%",
            backgroundColor: "#22c55e",
            marginRight: 10,
          }}
        ></div>
        Live Payouts
      </div>
    </div>,
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image size config
      ...size,
    },
  );
}
