"use client"

import React from "react"

export default function AboutBzr() {
  return (
    <div
      style={{
        padding: "24px",
        fontFamily: "'VT323', 'Courier New', monospace",
        fontSize: "18px",
        lineHeight: "1.5",
        color: "#1A1A1A",
        background: "#FAF4EA",
        minHeight: "100%",
      }}
    >
      {/* Header with logo */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <div
          style={{
            display: "inline-block",
            border: "2px solid #1A1A1A",
            padding: "16px 24px",
            background: "#C8C0B4",
            boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080, 4px 4px 0 rgba(0,0,0,0.2)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assests/bzr-logo.png"
            alt="BZR Logo"
            width={200}
            height={100}
            style={{ imageRendering: "auto", maxWidth: "100%", height: "auto" }}
          />
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "32px",
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "12px",
          color: "#6D0078",
          letterSpacing: "1px",
        }}
      >
        {">> THAT'S BIZARRE! <<"}
      </div>

      {/* Two-column content */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginBottom: "32px",
        }}
      >
        {/* Column 1: Who We Are */}
        <div
          style={{
            border: "1px solid #1A1A1A",
            background: "#FAF4EA",
            boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
          }}
        >
          <div
            style={{
              background: "#6D0078",
              color: "#FEFEFE",
              padding: "4px 8px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "8px",
              borderBottom: "1px solid #1A1A1A",
            }}
          >
            WHO_WE_ARE.TXT
          </div>
          <div style={{ padding: "16px" }}>
            <p style={{ marginBottom: "12px" }}>
              <strong style={{ color: "#BB1200" }}>BZR</strong> is a YouTube channel
              built for the musically curious. We sit down with niche, underground,
              and unsung artists to have real conversations about how music gets made.
            </p>
            <p style={{ marginBottom: "12px" }}>
              No algorithms, no mainstream playlists, no corporate gatekeeping.
              BZR goes straight to the source — the artists themselves — and
              brings their stories to you unfiltered.
            </p>
            <p>
              We believe the most interesting sounds come from the margins.
              From bedroom producers to noise legends, shoegaze revivalists to
              cassette-tape auteurs — if it&apos;s bizarre, we&apos;re into it.
            </p>
          </div>
        </div>

        {/* Column 2: The Mission */}
        <div
          style={{
            border: "1px solid #1A1A1A",
            background: "#FAF4EA",
            boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
          }}
        >
          <div
            style={{
              background: "#BB1200",
              color: "#FEFEFE",
              padding: "4px 8px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "8px",
              borderBottom: "1px solid #1A1A1A",
            }}
          >
            THE_MISSION.TXT
          </div>
          <div style={{ padding: "16px" }}>
            <p style={{ marginBottom: "12px" }}>
              <strong style={{ color: "#6D0078" }}>Our mission</strong> is to give a platform
              to the artists who deserve one — the ones making weird, wonderful,
              uncompromising music that doesn&apos;t fit in a box.
            </p>
            <p style={{ marginBottom: "12px" }}>
              Every interview is a deep dive. We don&apos;t do surface-level.
              We want to know the gear, the process, the failures, the 3 AM
              recording sessions, the albums that changed everything.
            </p>
            <p>
              If you&apos;ve ever fallen down a rabbit hole of obscure music at
              2 in the morning — this channel is for you.
            </p>
          </div>
        </div>
      </div>

      {/* Social links bar */}
      <div
        style={{
          border: "2px solid #1A1A1A",
          background: "#C8C0B4",
          boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "8px",
            color: "#1A1A1A",
          }}
        >
          FIND US:
        </span>
        {[
          { label: "YouTube", url: "https://youtube.com/@bzr", icon: "▶" },
          { label: "Instagram", url: "https://instagram.com/bzr", icon: "📷" },
          { label: "Twitter/X", url: "https://x.com/bzr", icon: "𝕏" },
          { label: "TikTok", url: "https://tiktok.com/@bzr", icon: "♪" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 10px",
              background: "#D8D0C4",
              border: "1px solid #1A1A1A",
              boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "#1A1A1A",
              textDecoration: "none",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#6D0078";
              (e.currentTarget as HTMLAnchorElement).style.color = "#FEFEFE";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#D8D0C4";
              (e.currentTarget as HTMLAnchorElement).style.color = "#1A1A1A";
            }}
          >
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </a>
        ))}
      </div>

      {/* Footer decorative element */}
      <div
        style={{
          marginTop: "32px",
          textAlign: "center",
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "7px",
          color: "#808080",
        }}
      >
        ═══════════════════════════════════════
        <br />
        © {new Date().getFullYear()} BZR — ALL RIGHTS BIZARRE
        <br />
        ═══════════════════════════════════════
      </div>
    </div>
  )
}
