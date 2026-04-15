"use client"

import { useState, useCallback, useEffect } from "react"
import DesktopIcon from "./desktop-icon"
import Window from "./window"
import Taskbar from "./taskbar"
import { User, Palette, Settings, Image, Film, ShoppingBag, Terminal, ShieldAlert } from "lucide-react"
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
  icon: LucideIcon
  color: string
  showOnDesktop: boolean
  defaultPosition: { x: number; y: number }
  component: string
}

const APP_REGISTRY: AppDefinition[] = [
  { id: "about", title: "About BZR", icon: User, color: "#6D0078", showOnDesktop: true, defaultPosition: { x: 24, y: 52 }, component: "AboutBzr" },
  { id: "videos", title: "Videos", icon: Film, color: "#BB1200", showOnDesktop: true, defaultPosition: { x: 24, y: 152 }, component: "Videos" },
  { id: "merch", title: "Merch", icon: ShoppingBag, color: "#A8A100", showOnDesktop: true, defaultPosition: { x: 24, y: 252 }, component: "Merch" },
  { id: "paint", title: "Paint", icon: Palette, color: "#4A9F6E", showOnDesktop: true, defaultPosition: { x: 24, y: 352 }, component: "Paint" },
  { id: "drawings", title: "Drawings", icon: Image, color: "#808080", showOnDesktop: true, defaultPosition: { x: 24, y: 452 }, component: "Drawings" },
  { id: "console", title: "Console", icon: Terminal, color: "#1A1A1A", showOnDesktop: true, defaultPosition: { x: 120, y: 52 }, component: "Console" },
  { id: "settings", title: "Settings", icon: Settings, color: "#8E8E93", showOnDesktop: true, defaultPosition: { x: 120, y: 152 }, component: "Settings" },
  { id: "admin", title: "BZR Admin", icon: ShieldAlert, color: "#BB1200", showOnDesktop: false, defaultPosition: { x: 200, y: 100 }, component: "Admin" },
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

function DesktopContent() {
  const { wallpaper } = useDesktop()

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

  // Retro dithered desktop background pattern
  const desktopStyle: React.CSSProperties = wallpaper
    ? {
        backgroundImage: `url(${wallpaper})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }
    : {
        background: `
          repeating-conic-gradient(#D8D0C4 0% 25%, #E0D8CC 0% 50%) 50% / 4px 4px,
          linear-gradient(135deg, #E8DFD2 0%, #D4C8B8 100%)
        `,
      }

  return (
    <div
      className="h-screen w-screen overflow-hidden relative"
      style={desktopStyle}
    >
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
          />
        )
      })}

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
