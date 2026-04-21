"use client"

import { useState, useEffect } from "react"

interface DockApp {
  id: string
  icon: string
  label: string
  color: string
}

interface TaskbarWindows {
  id: string
  title: string
  isOpen: boolean
  isMinimized: boolean
}

interface TaskbarProps {
  windows: TaskbarWindows[]
  onWindowClick: (id: string) => void
  accentColor: string
}

const dockApps: DockApp[] = [
  { id: "about", icon: "/assests/info.png", label: "About BZR", color: "#6D0078" },
  { id: "videos", icon: "/assests/videos.png", label: "Videos", color: "#BB1200" },
  { id: "merch", icon: "/assests/merch.png", label: "Merch", color: "#A8A100" },
  { id: "paint", icon: "/assests/paint.png", label: "Paint", color: "#4A9F6E" },
  { id: "drawings", icon: "/assests/folder.png", label: "Drawings", color: "#808080" },
  { id: "console", icon: "/assests/brain.png", label: "Console", color: "#1A1A1A" },
  { id: "settings", icon: "/assests/antena.png", label: "Settings", color: "#8E8E93" },
]

export default function Taskbar({ windows, onWindowClick }: TaskbarProps) {
  const [mounted, setMounted] = useState(false)
  const [currentTime, setCurrentTime] = useState<Date | null>(null)

  useEffect(() => {
    setMounted(true)
    const updateDateTime = () => setCurrentTime(new Date())
    updateDateTime()
    const timer = setInterval(updateDateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  if (!mounted || !currentTime) {
    return null
  }

  const openWindows = windows.filter((w) => w.isOpen)

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
  }

  return (
    <>
      {/* ─── Top Menu Bar ─── */}
      <div className="macos-menubar">
        <div className="flex items-center gap-2">
          {/* BZR branding */}
          <span
            className="menu-item"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "9px",
              fontWeight: "bold",
              color: "#6D0078",
              letterSpacing: "1px",
            }}
          >
            BZR
          </span>
          <span style={{ opacity: 0.3, fontSize: "10px" }}>│</span>
          {openWindows.length > 0 && (
            <>
              <span
                className="menu-item"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: "14px",
                  opacity: 0.85,
                }}
              >
                {openWindows[openWindows.length - 1]?.title}
              </span>
            </>
          )}
          {openWindows.length === 0 && (
            <span
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "14px",
                opacity: 0.5,
              }}
            >
              Ready
            </span>
          )}
        </div>
        <div
          className="flex items-center gap-3"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "14px",
          }}
        >
          <span style={{ opacity: 0.7 }}>{formatDate(currentTime)}</span>
          <span
            style={{
              background: "#1A1A1A",
              color: "#4A9F6E",
              padding: "0 6px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "8px",
              letterSpacing: "1px",
            }}
          >
            {formatTime(currentTime)}
          </span>
        </div>
      </div>

      {/* ─── Bottom Dock / Taskbar ─── */}
      <div className="macos-dock">
        {/* Start-like BZR button */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            padding: "2px 10px",
            marginRight: "4px",
            background: "#6D0078",
            color: "#FEFEFE",
            border: "1px solid #1A1A1A",
            boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 0 rgba(0,0,0,0.3)",
            cursor: "default",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "7px",
            height: "28px",
            letterSpacing: "1px",
          }}
        >
          ✦ BZR
        </div>

        {/* Separator */}
        <div className="dock-separator" />

        {/* App buttons */}
        {dockApps.map((app, index) => {
          const isOpen = windows.some((w) => w.id === app.id && w.isOpen)

          return (
            <div key={app.id} className="flex items-center">
              <div
                className="dock-item"
                onClick={() => onWindowClick(app.id)}
                style={{
                  background: isOpen ? "var(--bzr-cream-light, #FAF4EA)" : undefined,
                  boxShadow: isOpen
                    ? "inset -1px -1px 0 var(--bevel-highlight, #F4EDE4), inset 1px 1px 0 var(--bevel-shadow, #808080)"
                    : undefined,
                }}
              >
                <div className="dock-icon">
                  <img
                    src={app.icon}
                    alt={app.label}
                    draggable={false}
                    style={{
                      width: "22px",
                      height: "22px",
                      objectFit: "contain",
                      imageRendering: "pixelated",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: "14px",
                    color: "#1A1A1A",
                    whiteSpace: "nowrap",
                  }}
                >
                  {app.label}
                </span>
                {isOpen && <div className="dock-indicator" />}
              </div>
              {/* Separator before settings */}
              {index === dockApps.length - 2 && <div className="dock-separator" />}
            </div>
          )
        })}
      </div>
    </>
  )
}
