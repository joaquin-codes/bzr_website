"use client"
/* eslint-disable @next/next/no-img-element */

import { useState } from "react"
import { useDesktop } from "@/contexts/desktop-context"
import { Check } from "lucide-react"

const colorOptions = [
  { color: "#6D0078", name: "BZR Purple" },
  { color: "#BB1200", name: "BZR Red" },
  { color: "#A8A100", name: "BZR Yellow" },
  { color: "#4A9F6E", name: "BZR Teal" },
  { color: "#1A1A1A", name: "Black" },
  { color: "#808080", name: "Gray" },
  { color: "#C8C0B4", name: "Stone" },
  { color: "#F0E4D4", name: "Cream" },
]

const bgColorOptions = [
  { color: "#402244", name: "Deep Purple" },
  { color: "#5E2723", name: "Deep Red" },
  { color: "#5E592F", name: "Deep Yellow" },
  { color: "#2D5A42", name: "Deep Teal" },
  { color: "#42464A", name: "Slate" },
  { color: "#B3A897", name: "Classic Beige" },
  { color: "#222222", name: "Charcoal" },
]

interface SettingsContentProps {
  setAccentColor: (color: string) => void
}

export default function SettingsContent({ setAccentColor }: SettingsContentProps) {
  const { wallpaper, setWallpaper, wallpapersArray, backgroundColor, setBackgroundColor } = useDesktop()
  const [selectedAccent, setSelectedAccent] = useState("#6D0078")

  const handleAccentChange = (color: string) => {
    setSelectedAccent(color)
    setAccentColor(color)
    // Apply to CSS variables immediately so titlebar, dock indicator, etc. update live
    document.documentElement.style.setProperty("--titlebar-active", color)
    document.documentElement.style.setProperty("--bzr-purple", color)
    document.documentElement.style.setProperty("--accent-color", color)
  }

  return (
    <div
      style={{
        padding: "0",
        fontFamily: "'VT323', 'Courier New', monospace",
        fontSize: "16px",
        color: "#1A1A1A",
        background: "#FAF4EA",
        height: "100%",
        overflowY: "auto",
      }}
    >
      {/* Settings Header */}
      <div
        style={{
          padding: "8px 16px",
          background: "#1A1A1A",
          borderBottom: "2px solid " + selectedAccent,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <img src="/assests/antena.png" alt="Settings" style={{ width: 24, height: 24, imageRendering: "pixelated" }} />
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "9px", color: "#FAF4EA", letterSpacing: "1px" }}>
          SYSTEM SETTINGS
        </span>
      </div>

      <div style={{ padding: "16px" }}>

        {/* Live Preview Strip */}
        <div
          style={{
            marginBottom: "20px",
            border: "1px solid #1A1A1A",
            boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
          }}
        >
          <div
            style={{
              background: selectedAccent,
              padding: "5px 10px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <div style={{ width: 12, height: 12, border: "1px solid rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.2)" }} />
            <div style={{ width: 12, height: 12, border: "1px solid rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.2)" }} />
            <div style={{ width: 12, height: 12, border: "1px solid rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.2)" }} />
            <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", color: "#fff", marginLeft: 6, flex: 1, textAlign: "center", letterSpacing: "0.5px" }}>
              PREVIEW — Active Window
            </span>
          </div>
          <div style={{ padding: "12px", background: "#FAF4EA", fontFamily: "'VT323', monospace", fontSize: "15px", color: "#1A1A1A" }}>
            This is how your accent color looks on window title bars and highlights.
          </div>
        </div>

        {/* Accent Color */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              background: "#C8C0B4",
              padding: "4px 8px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "8px",
              border: "1px solid #1A1A1A",
              boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
              marginBottom: "8px",
            }}
          >
            ACCENT COLOR
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              padding: "16px",
              border: "1px solid #1A1A1A",
              background: "#FAF4EA",
              boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
            }}
          >
            {colorOptions.map(({ color, name }) => {
              const isSelected = selectedAccent === color
              return (
                <div
                  key={color}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}
                >
                  <button
                    onClick={() => handleAccentChange(color)}
                    title={name}
                    style={{
                      width: "40px",
                      height: "40px",
                      background: color,
                      border: isSelected ? "3px solid #1A1A1A" : "2px solid #808080",
                      cursor: "pointer",
                      position: "relative",
                      boxShadow: isSelected
                        ? "0 0 0 2px #FAF4EA, 0 0 0 4px #1A1A1A, 3px 3px 0 rgba(0,0,0,0.4)"
                        : "inset 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 0 rgba(0,0,0,0.2), 2px 2px 0 rgba(0,0,0,0.15)",
                      transform: isSelected ? "scale(1.15)" : "scale(1)",
                      transition: "transform 0.1s, box-shadow 0.1s",
                    }}
                  >
                    {isSelected && (
                      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Check style={{ width: 16, height: 16, color: "#fff", filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.6))" }} />
                      </div>
                    )}
                  </button>
                  <span style={{ fontFamily: "'VT323', monospace", fontSize: "11px", color: "#808080", whiteSpace: "nowrap" }}>
                    {name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Background Color */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              background: "#C8C0B4",
              padding: "4px 8px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "8px",
              border: "1px solid #1A1A1A",
              boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
              marginBottom: "8px",
            }}
          >
            BACKGROUND COLOR
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              padding: "16px",
              border: "1px solid #1A1A1A",
              background: "#FAF4EA",
              boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
            }}
          >
            {bgColorOptions.map(({ color, name }) => {
              const isSelected = backgroundColor === color && !wallpaper
              return (
                <div
                  key={color}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}
                >
                  <button
                    onClick={() => {
                      setBackgroundColor(color)
                      setWallpaper("") // Clear wallpaper to show background color
                    }}
                    title={name}
                    style={{
                      width: "40px",
                      height: "40px",
                      background: color,
                      border: isSelected ? `3px solid ${selectedAccent}` : "2px solid #808080",
                      cursor: "pointer",
                      position: "relative",
                      boxShadow: isSelected
                        ? `0 0 0 2px #FAF4EA, 0 0 0 4px ${selectedAccent}, 3px 3px 0 rgba(0,0,0,0.4)`
                        : "inset 1px 1px 0 rgba(255,255,255,0.1), inset -1px -1px 0 rgba(0,0,0,0.3), 2px 2px 0 rgba(0,0,0,0.15)",
                      transform: isSelected ? "scale(1.15)" : "scale(1)",
                      transition: "transform 0.1s, box-shadow 0.1s",
                    }}
                  >
                    {isSelected && (
                      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Check style={{ width: 16, height: 16, color: "#fff", filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.6))" }} />
                      </div>
                    )}
                  </button>
                  <span style={{ fontFamily: "'VT323', monospace", fontSize: "11px", color: "#808080", whiteSpace: "nowrap" }}>
                    {name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Wallpaper */}
        <div>
          <div
            style={{
              background: "#C8C0B4",
              padding: "4px 8px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "8px",
              border: "1px solid #1A1A1A",
              boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
              marginBottom: "8px",
            }}
          >
            WALLPAPER
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
              padding: "12px",
              border: "1px solid #1A1A1A",
              background: "#FAF4EA",
              boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
            }}
          >
            {wallpapersArray.map((wp: string, index: number) => (
              <button
                key={wp || `wp-${index}`}
                style={{
                  position: "relative",
                  aspectRatio: "16/9",
                  overflow: "hidden",
                  border: wallpaper === wp ? `3px solid ${selectedAccent}` : "2px solid #1A1A1A",
                  cursor: "pointer",
                  background: "#C8C0B4",
                  boxShadow: wallpaper === wp
                    ? `inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4, 0 0 0 1px ${selectedAccent}`
                    : "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
                }}
                onClick={() => setWallpaper(wp)}
              >
                {wp ? (
                  <img
                    src={wp}
                    alt={`Wallpaper ${index + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "repeating-conic-gradient(#D8D0C4 0% 25%, #E0D8CC 0% 50%) 50% / 4px 4px",
                      fontFamily: "'Press Start 2P', monospace",
                      fontSize: "7px",
                      color: "#808080",
                    }}
                  >
                    PATTERN
                  </div>
                )}
                {wallpaper === wp && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,0,0,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "24px",
                        height: "24px",
                        background: selectedAccent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "2px solid #fff",
                      }}
                    >
                      <Check style={{ width: 14, height: 14, color: "#fff" }} />
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
