"use client"

import React from "react"
import { useDesktop } from "@/contexts/desktop-context"

export default function MerchStore() {
  const { merchItems } = useDesktop()

  return (
    <div
      style={{
        fontFamily: "'VT323', 'Courier New', monospace",
        fontSize: "16px",
        color: "#1A1A1A",
        background: "#FAF4EA",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Toolbar */}
      <div
        style={{
          padding: "4px 8px",
          background: "#C8C0B4",
          borderBottom: "1px solid #1A1A1A",
          boxShadow: "inset 0 -1px 0 #808080, inset 0 1px 0 #F4EDE4",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "8px",
          }}
        >
          🛒 BZR MERCH
        </span>
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "7px",
            color: "#BB1200",
          }}
        >
          COMING SOON
        </span>
      </div>

      {/* Banner */}
      <div
        style={{
          margin: "12px",
          padding: "16px",
          background: "#6D0078",
          color: "#FEFEFE",
          border: "2px solid #1A1A1A",
          boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.2), 3px 3px 0 rgba(0,0,0,0.25)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "14px",
            marginBottom: "8px",
            lineHeight: "1.6",
          }}
        >
          BZR MERCH STORE
        </div>
        <div style={{ fontSize: "18px", opacity: 0.9 }}>
          Official merchandise is on the way. Stay tuned for drops.
        </div>
        <div
          style={{
            marginTop: "8px",
            fontSize: "14px",
            opacity: 0.7,
          }}
        >
          ═══════════════════════════════════
        </div>
      </div>

      {/* Product Grid */}
      <div
        style={{
          flex: 1,
          padding: "0 12px 12px 12px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "12px",
          alignContent: "start",
          overflowY: "auto",
        }}
      >
        {merchItems.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #1A1A1A",
              background: "#FAF4EA",
              boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080, 2px 2px 0 rgba(0,0,0,0.15)",
              overflow: "hidden",
              opacity: item.status === "coming-soon" ? 0.75 : 1,
            }}
          >
            {/* Product image placeholder */}
            <div
              style={{
                width: "100%",
                aspectRatio: "1/1",
                background: item.imageColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderBottom: "1px solid #1A1A1A",
                position: "relative",
              }}
            >
              <span
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "24px",
                  color: "rgba(255,255,255,0.3)",
                }}
              >
                BZR
              </span>
              {item.status === "coming-soon" && (
                <div
                  style={{
                    position: "absolute",
                    bottom: "8px",
                    right: "8px",
                    padding: "2px 6px",
                    background: "#A8A100",
                    border: "1px solid #1A1A1A",
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: "6px",
                    color: "#1A1A1A",
                  }}
                >
                  SOON
                </div>
              )}
            </div>

            {/* Product info */}
            <div style={{ padding: "8px" }}>
              <div
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "8px",
                  marginBottom: "4px",
                  lineHeight: "1.4",
                }}
              >
                {item.name}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#808080",
                  marginBottom: "6px",
                }}
              >
                {item.description}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: "10px",
                    color: "#BB1200",
                  }}
                >
                  {item.price}
                </span>
                <button
                  disabled={item.status === "coming-soon"}
                  style={{
                    padding: "2px 8px",
                    fontFamily: "'VT323', monospace",
                    fontSize: "14px",
                    background: item.status === "coming-soon" ? "#B8B0A4" : "#C8C0B4",
                    color: item.status === "coming-soon" ? "#808080" : "#1A1A1A",
                    border: "1px solid #1A1A1A",
                    boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
                    cursor: item.status === "coming-soon" ? "not-allowed" : "pointer",
                  }}
                >
                  {item.status === "coming-soon" ? "Coming Soon" : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Status bar */}
      <div
        style={{
          padding: "2px 8px",
          background: "#C8C0B4",
          borderTop: "1px solid #1A1A1A",
          boxShadow: "inset 0 1px 0 #F4EDE4",
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "7px",
          color: "#808080",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{merchItems.length} items</span>
        <span>BZR STORE</span>
      </div>
    </div>
  )
}
