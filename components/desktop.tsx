"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import DesktopIcon from "./desktop-icon"
import Window from "./window"
import Taskbar from "./taskbar"
import { ShieldAlert } from "lucide-react"
import Paint from "./paint"
import SettingsContent from "./settings-content"
import { DesktopProvider, useDesktop } from "@/contexts/desktop-context"
import DrawingsFolder from "./drawings-folder"
import AboutBzr from "./about-bzr"
import VideosGallery from "./videos-gallery"
import MerchStore from "./merch-store"
import TerminalConsole from "./terminal-console"
import AdminDashboard from "./admin-dashboard"
import type { LucideIcon } from "lucide-react"

/* ─────────────────────────────────────────────
 *  APP REGISTRY
 *  Add new apps here — everything else derives from this.
 * ───────────────────────────────────────────── */

interface AppDefinition {
  id: string
  title: string
  icon: LucideIcon | string
  color: string
  showOnDesktop: boolean
  defaultPosition: { x: number; y: number }
  component: string
}

const APP_REGISTRY: AppDefinition[] = [
  { id: "about", title: "About BZR", icon: "/assests/info.png", color: "#6D0078", showOnDesktop: true, defaultPosition: { x: 24, y: 52 }, component: "AboutBzr" },
  { id: "videos", title: "Videos", icon: "/assests/videos.png", color: "#BB1200", showOnDesktop: true, defaultPosition: { x: 24, y: 172 }, component: "Videos" },
  { id: "merch", title: "Merch", icon: "/assests/merch.png", color: "#A8A100", showOnDesktop: true, defaultPosition: { x: 24, y: 292 }, component: "Merch" },
  { id: "paint", title: "Paint", icon: "/assests/paint.png", color: "#4A9F6E", showOnDesktop: true, defaultPosition: { x: 24, y: 412 }, component: "Paint" },
  { id: "drawings", title: "Drawings", icon: "/assests/folder.png", color: "#808080", showOnDesktop: true, defaultPosition: { x: 124, y: 52 }, component: "Drawings" },
  { id: "console", title: "Console", icon: "/assests/brain.png", color: "#1A1A1A", showOnDesktop: true, defaultPosition: { x: 124, y: 172 }, component: "Console" },
  { id: "settings", title: "Settings", icon: "/assests/antena.png", color: "#8E8E93", showOnDesktop: true, defaultPosition: { x: 124, y: 292 }, component: "Settings" },
  { id: "admin", title: "BZR Admin", icon: ShieldAlert, color: "#BB1200", showOnDesktop: false, defaultPosition: { x: 200, y: 100 }, component: "Admin" },
]

/* ─── Swirl decorations for desktop background ─── */
const SWIRL_DECORATIONS = [
  { src: "/assests/Purple%20Spiral.png", size: 220, top: "8%", left: "75%", duration: 25, opacity: 0.12, delay: 0 },
  { src: "/assests/Teal%20Spiral.png", size: 160, top: "55%", left: "60%", duration: 30, opacity: 0.09, delay: 5 },
  { src: "/assests/Red%20Spiral.png", size: 180, top: "30%", left: "85%", duration: 35, opacity: 0.08, delay: 10 },
  { src: "/assests/Yellow%20Spiral.png", size: 140, top: "70%", left: "20%", duration: 28, opacity: 0.10, delay: 3 },
  { src: "/assests/Red%20Asterisk.png", size: 60, top: "15%", left: "45%", duration: 18, opacity: 0.07, delay: 7 },
  { src: "/assests/Teal%20Asterisk.png", size: 50, top: "80%", left: "80%", duration: 22, opacity: 0.08, delay: 12 },
  { src: "/assests/Purple%20Asterisk.png", size: 45, top: "45%", left: "35%", duration: 20, opacity: 0.06, delay: 2 },
]

// ─── Types ───

interface IconPosition {
  id: string
  left: number
  top: number
}

interface WindowState {
  id: string
  title: string
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  zIndex: number
  component: string
  position: { x: number; y: number }
  previousPosition?: { x: number; y: number }
}

// ─── Desktop Content ───

interface ContextMenu {
  x: number
  y: number
  iconId: string
}

function DesktopContent() {
  const { wallpaper, files, deleteFile, setFileAsWallpaper, wallpapersArray, setWallpapersArray, backgroundColor } = useDesktop()
  const [contextMenu, setContextMenu] = useState<ContextMenu | null>(null)
  const contextMenuRef = useRef<HTMLDivElement>(null)

  const [iconPositions, setIconPositions] = useState<IconPosition[]>(
    APP_REGISTRY.filter((app) => app.showOnDesktop).map((app) => ({
      id: app.id,
      left: app.defaultPosition.x,
      top: app.defaultPosition.y,
    }))
  )

  const [windows, setWindows] = useState<WindowState[]>(
    APP_REGISTRY.map((app, i) => ({
      id: app.id,
      title: app.title,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 0,
      component: app.component,
      position: { x: 120 + i * 30, y: 60 + i * 30 },
    }))
  )

  const [maxZIndex, setMaxZIndex] = useState(0)
  const [focusedWindowId, setFocusedWindowId] = useState<string | null>(null)
  const [accentColor, setAccentColor] = useState("#6D0078")

  useEffect(() => {
    document.documentElement.style.setProperty("--accent-color", accentColor)
  }, [accentColor])

  const moveIcon = useCallback((id: string, left: number, top: number) => {
    setIconPositions((prev) => prev.map((icon) => (icon.id === id ? { ...icon, left, top } : icon)))
  }, [])

  // Close context menu on outside click
  useEffect(() => {
    const handleClick = () => setContextMenu(null)
    if (contextMenu) {
      window.addEventListener("click", handleClick)
      return () => window.removeEventListener("click", handleClick)
    }
  }, [contextMenu])

  const handleIconRightClick = useCallback((e: React.MouseEvent, iconId: string) => {
    e.preventDefault()
    e.stopPropagation()
    setContextMenu({ x: e.clientX, y: e.clientY, iconId })
  }, [])

  const handleDeleteIcon = useCallback((iconId: string) => {
    // For file-based icons (drawings), delete the file
    const file = files.find((f) => f.id === iconId)
    if (file) {
      deleteFile(iconId)
    }
    setContextMenu(null)
  }, [files, deleteFile])

  const handleSetAsWallpaper = useCallback((iconId: string) => {
    // Check if it's a saved drawing/file
    const file = files.find((f) => f.id === iconId)
    if (file && file.content) {
      setWallpapersArray([...wallpapersArray, file.content])
      setContextMenu(null)
      return
    }
    // Otherwise use the app's PNG icon as wallpaper if it's an image
    const app = APP_REGISTRY.find((a) => a.id === iconId)
    if (app && typeof app.icon === "string") {
      setWallpapersArray([...wallpapersArray, app.icon])
    }
    setContextMenu(null)
  }, [files, wallpapersArray, setWallpapersArray])

  const openWindow = useCallback(
    (id: string) => {
      setWindows((prev) => {
        const existingWindowIndex = prev.findIndex((window) => window.id === id)
        if (existingWindowIndex !== -1) {
          const newZIndex = maxZIndex + 1
          setMaxZIndex(newZIndex)
          setFocusedWindowId(id)
          return prev.map((window, index) =>
            index === existingWindowIndex ? { ...window, isOpen: true, isMinimized: false, zIndex: newZIndex } : window,
          )
        } else {
          const newZIndex = maxZIndex + 1
          setMaxZIndex(newZIndex)
          setFocusedWindowId(id)
          return [
            ...prev,
            {
              id,
              title: id.charAt(0).toUpperCase() + id.slice(1),
              isOpen: true,
              isMinimized: false,
              isMaximized: false,
              zIndex: newZIndex,
              component: id,
              position: { x: 120, y: 60 },
            },
          ]
        }
      })
    },
    [maxZIndex],
  )

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((window) =>
        window.id === id ? { ...window, isOpen: false, isMinimized: false, isMaximized: false } : window,
      ),
    )
    setFocusedWindowId(null)
  }, [])

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((window) => (window.id === id ? { ...window, isMinimized: true } : window)))
    setFocusedWindowId(null)
  }, [])

  const maximizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((window) => {
        if (window.id === id) {
          if (!window.isMaximized) {
            return {
              ...window,
              isMaximized: true,
              previousPosition: window.position,
              position: { x: 0, y: 0 },
            }
          } else {
            return {
              ...window,
              isMaximized: false,
              position: window.previousPosition || window.position,
            }
          }
        }
        return window
      }),
    )
  }, [])

  const bringToFront = useCallback((id: string) => {
    setMaxZIndex((prevZIndex) => {
      const newZIndex = prevZIndex + 1
      setWindows((prev) =>
        prev.map((window) =>
          window.id === id ? { ...window, zIndex: newZIndex, isMinimized: false, isOpen: true } : window,
        ),
      )
      setFocusedWindowId(id)
      return newZIndex
    })
  }, [])

  const updateWindowPosition = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) => prev.map((window) => (window.id === id ? { ...window, position: { x, y } } : window)))
  }, [])

  // Build a lookup for icon colors from the registry
  const appLookup = Object.fromEntries(APP_REGISTRY.map((app) => [app.id, app]))

  // Retro dithered desktop background pattern over selected background color
  const desktopStyle: React.CSSProperties = wallpaper
    ? {
        backgroundImage: `url(${wallpaper})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }
    : {
        background: `
          repeating-conic-gradient(rgba(255, 255, 255, 0.04) 0% 25%, rgba(0, 0, 0, 0.04) 0% 50%) 50% / 4px 4px,
          ${backgroundColor}
        `,
      }

  return (
    <div
      className="h-screen w-screen overflow-hidden relative"
      style={desktopStyle}
    >
      {/* ─── Spinning Swirl Background Decorations ─── */}
      <div className="swirl-container" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        {SWIRL_DECORATIONS.map((swirl, i) => (
          <img
            key={i}
            src={swirl.src}
            alt=""
            draggable={false}
            className="swirl-element"
            style={{
              position: "absolute",
              width: swirl.size,
              height: swirl.size,
              top: swirl.top,
              left: swirl.left,
              opacity: swirl.opacity,
              animation: `swirlSpin ${swirl.duration}s linear infinite`,
              animationDelay: `${swirl.delay}s`,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      {/* Desktop Icons */}
      {iconPositions.map(({ id, left, top }) => {
        const app = appLookup[id]
        if (!app) return null
        return (
          <DesktopIcon
            key={id}
            id={id}
            left={left}
            top={top}
            icon={app.icon}
            label={app.title}
            color={app.color}
            onDoubleClick={() => openWindow(id)}
            onDragEnd={moveIcon}
            onContextMenu={(e) => handleIconRightClick(e, id)}
          />
        )
      })}

      {/* Right-click Context Menu */}
      {contextMenu && (
        <div
          ref={contextMenuRef}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "fixed",
            left: contextMenu.x,
            top: contextMenu.y,
            zIndex: 99999,
            background: "var(--bzr-surface)",
            border: "1px solid var(--bzr-border)",
            boxShadow: "inset 1px 1px 0 var(--bevel-highlight), inset -1px -1px 0 var(--bevel-shadow), 3px 3px 0 rgba(0,0,0,0.25)",
            minWidth: "180px",
            fontFamily: "'VT323', monospace",
            fontSize: "16px",
          }}
        >
          <div
            style={{
              padding: "3px 8px",
              background: "var(--bzr-purple)",
              color: "#fff",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "7px",
              letterSpacing: "0.5px",
              marginBottom: "2px",
            }}
          >
            {APP_REGISTRY.find(a => a.id === contextMenu.iconId)?.title ?? contextMenu.iconId}
          </div>
          <button
            style={{
              display: "block", width: "100%", textAlign: "left",
              padding: "4px 12px", background: "none", border: "none",
              cursor: "pointer", fontFamily: "'VT323', monospace", fontSize: "16px",
              color: "var(--bzr-black)",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bzr-purple)", e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.background = "none", e.currentTarget.style.color = "var(--bzr-black)")}
            onClick={() => handleSetAsWallpaper(contextMenu.iconId)}
          >
            🖼 Set Icon as Wallpaper
          </button>
          <div style={{ height: "1px", background: "var(--bevel-shadow)", borderBottom: "1px solid var(--bevel-highlight)", margin: "2px 0" }} />
          <button
            style={{
              display: "block", width: "100%", textAlign: "left",
              padding: "4px 12px", background: "none", border: "none",
              cursor: "pointer", fontFamily: "'VT323', monospace", fontSize: "16px",
              color: "var(--bzr-red)",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bzr-red)", e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.background = "none", e.currentTarget.style.color = "var(--bzr-red)")}
            onClick={() => handleDeleteIcon(contextMenu.iconId)}
          >
            🗑 Delete
          </button>
          <div style={{ height: "1px", background: "var(--bevel-shadow)", borderBottom: "1px solid var(--bevel-highlight)", margin: "2px 0" }} />
          <button
            style={{
              display: "block", width: "100%", textAlign: "left",
              padding: "4px 12px", background: "none", border: "none",
              cursor: "pointer", fontFamily: "'VT323', monospace", fontSize: "16px",
              color: "var(--bzr-black)",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--bzr-teal)", e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.background = "none", e.currentTarget.style.color = "var(--bzr-black)")}
            onClick={() => { openWindow(contextMenu.iconId); setContextMenu(null) }}
          >
            ▶ Open
          </button>
        </div>
      )}

      {/* Windows */}
      {windows.map(
        (window) =>
          window.isOpen && (
            <Window
              key={window.id}
              id={window.id}
              title={window.title}
              zIndex={window.zIndex}
              position={window.position}
              isMinimized={window.isMinimized}
              isMaximized={window.isMaximized}
              isFocused={focusedWindowId === window.id}
              onClose={() => closeWindow(window.id)}
              onMinimize={() => minimizeWindow(window.id)}
              onMaximize={() => maximizeWindow(window.id)}
              onFocus={() => bringToFront(window.id)}
              onMove={updateWindowPosition}
            >
              <WindowContent type={window.component} setAccentColor={setAccentColor} closeWindow={() => closeWindow(window.id)} openWindow={openWindow} />
            </Window>
          ),
      )}

      {/* Dock & Menu Bar */}
      <Taskbar
        windows={windows}
        onWindowClick={(id) => {
          const window = windows.find((w) => w.id === id)
          if (window?.isOpen) {
            if (window.isMinimized) {
              bringToFront(id)
            } else {
              bringToFront(id)
            }
          } else {
            openWindow(id)
          }
        }}
        accentColor={accentColor}
      />
    </div>
  )
}

// Main Desktop component that provides the context
export default function Desktop() {
  return (
    <DesktopProvider>
      <DesktopContent />
    </DesktopProvider>
  )
}

function WindowContent({ type, setAccentColor, openWindow, closeWindow }: { type: string; setAccentColor: (color: string) => void; openWindow: (id: string) => void; closeWindow: () => void }) {
  switch (type) {
    case "AboutBzr":
      return <AboutBzr />
    case "Videos":
      return <VideosGallery />
    case "Merch":
      return <MerchStore />
    case "Paint":
      return <Paint />
    case "Settings":
      return <SettingsContent setAccentColor={setAccentColor} />
    case "Drawings":
      return <DrawingsFolder />
    case "Console":
      return <TerminalConsole openWindow={openWindow} />
    case "Admin":
      return <AdminDashboard closeWindow={closeWindow} />
    default:
      return null
  }
}
