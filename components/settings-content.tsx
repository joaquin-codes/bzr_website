"use client"
/* eslint-disable @next/next/no-img-element */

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

interface SettingsContentProps {
  setAccentColor: (color: string) => void
}

export default function SettingsContent({ setAccentColor }: SettingsContentProps) {
  const { wallpaper, setWallpaper, wallpapersArray } = useDesktop()

  return (
    <div
      style={{
        padding: "16px",
        fontFamily: "'VT323', 'Courier New', monospace",
        fontSize: "16px",
        color: "#1A1A1A",
        background: "#FAF4EA",
      }}
    >
      <h2
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "12px",
          marginBottom: "20px",
        }}
      >
        Settings
      </h2>

      {/* Accent Color */}
      <div style={{ marginBottom: "24px" }}>
        <div
          style={{
            background: "#C8C0B4",
            padding: "4px 8px",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "8px",
            borderBottom: "1px solid #1A1A1A",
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
            gap: "8px",
            padding: "12px",
            border: "1px solid #1A1A1A",
            background: "#FAF4EA",
            boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
          }}
        >
          {colorOptions.map(({ color, name }) => (
            <button
              key={color}
              onClick={() => setAccentColor(color)}
              title={name}
              style={{
                width: "32px",
                height: "32px",
                background: color,
                border: "2px solid #1A1A1A",
                cursor: "pointer",
                boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 0 rgba(0,0,0,0.2)",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  bottom: "-16px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  fontFamily: "'VT323', monospace",
                  fontSize: "10px",
                  whiteSpace: "nowrap",
                  color: "#808080",
                }}
              >
                {name}
              </span>
            </button>
          ))}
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
            borderBottom: "1px solid #1A1A1A",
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
                border: wallpaper === wp ? "3px solid #6D0078" : "2px solid #1A1A1A",
                cursor: "pointer",
                background: "#C8C0B4",
                boxShadow: wallpaper === wp
                  ? "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4"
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
                    background: "rgba(109, 0, 120, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "24px",
                      height: "24px",
                      background: "#6D0078",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
