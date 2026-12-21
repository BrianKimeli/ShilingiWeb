import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || SITE_NAME).slice(0, 120);
  const category = (searchParams.get("category") || "Editorial").toUpperCase();
  const author = searchParams.get("author") || "";
  const readTime = searchParams.get("readTime") || "";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0b1915 0%, #0f2922 55%, #004d3a 100%)",
          padding: "56px 64px",
          color: "#fafaf8",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top Masthead Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.18)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 700,
                fontStyle: "italic",
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              {SITE_NAME}
            </span>
            <span
              style={{
                fontSize: "14px",
                fontFamily: "sans-serif",
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                color: "#6ee7b7",
                marginTop: "6px",
              }}
            >
              {SITE_TAGLINE}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.18)",
              border: "1px solid rgba(110, 231, 183, 0.4)",
              padding: "10px 22px",
              fontSize: "16px",
              fontFamily: "sans-serif",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#a7f3d0",
            }}
          >
            {category}
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            paddingTop: "32px",
            paddingBottom: "32px",
          }}
        >
          <div
            style={{
              fontSize: title.length > 72 ? "48px" : "58px",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom Attribution */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "22px",
            fontFamily: "sans-serif",
            fontSize: "20px",
            color: "#d1fae5",
          }}
        >
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            {author ? <span style={{ fontWeight: 700 }}>{author}</span> : null}
            {author && readTime ? <span style={{ opacity: 0.5 }}>•</span> : null}
            {readTime ? <span>{readTime} min read</span> : null}
          </div>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "999px",
              background: "#10b981",
            }}
          />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
