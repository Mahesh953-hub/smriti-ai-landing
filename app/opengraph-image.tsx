import { ImageResponse } from "next/og"
import { DEMO_BADGE, site } from "@/lib/site"

export const alt = `${site.name} — memory infrastructure for intelligent systems`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Generated at build time so social cards do not need a checked-in binary. */
export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #0a0e27 0%, #1a0f2e 50%, #0f1b3c 100%)",
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(32, 178, 170, 0.15)",
              color: "#20b2aa",
              fontSize: 56,
            }}
          >
            Σ
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 36, letterSpacing: -1 }}>{site.name}</div>
            <div style={{ fontSize: 22, color: "#ffd700", letterSpacing: 4, textTransform: "uppercase" }}>
              {DEMO_BADGE}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 56, fontSize: 68, lineHeight: 1.15, maxWidth: 940 }}>
          Context is intelligence. Memory preserves it.
        </div>

        <div style={{ marginTop: 32, fontSize: 30, color: "#a3a3a3", maxWidth: 940 }}>
          A concept demo for memory infrastructure for modern AI systems.
        </div>
      </div>
    ),
    size,
  )
}
