import { ImageResponse } from "next/og";

// LinkedIn/WhatsApp/Twitter par link share karne par ye image dikhti hai
export const alt = "TaskFlow, a fast and simple task manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0f1115",
          color: "#f4f5f7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              background: "#0f9b6e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Text ki jagah SVG: default font mein ye glyph nahi hota */}
            <svg width="52" height="52" viewBox="0 0 32 32">
              <path
                d="M9 17.5l4.5 4.5L23 11.5"
                fill="none"
                stroke="#ffffff"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ marginLeft: 28, fontSize: 64, fontWeight: 700, display: "flex" }}>
            TaskFlow
          </div>
        </div>

        <div style={{ marginTop: 48, fontSize: 56, fontWeight: 700, lineHeight: 1.15, display: "flex" }}>
          Stay on top of what matters.
        </div>

        <div style={{ marginTop: 28, fontSize: 30, color: "#9aa3b2", display: "flex" }}>
          Search, filters, undo and keyboard shortcuts. Your data stays in your browser.
        </div>

        <div style={{ marginTop: 56, fontSize: 24, color: "#34d399", display: "flex" }}>
          Next.js · TypeScript · Tailwind CSS
        </div>
      </div>
    ),
    { ...size },
  );
}