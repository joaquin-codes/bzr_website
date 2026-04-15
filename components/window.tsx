"use client"

import type React from "react"
import { useRef, useEffect, useState, useCallback } from "react"

interface WindowProps {
  id: string
  title: string
  children: React.ReactNode
  zIndex: number
  position: { x: number; y: number }
  isMinimized: boolean
  isMaximized: boolean
  isFocused: boolean
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
  onFocus: () => void
  onMove: (id: string, x: number, y: number) => void
}

const WINDOW_SIZES: Record<string, { width: string; maxWidth: string; height: string; maxHeight: string }> = {
  paint: { width: "90vw", maxWidth: "720px", height: "calc(85vh - 80px)", maxHeight: "640px" },
  videos: { width: "90vw", maxWidth: "860px", height: "calc(85vh - 80px)", maxHeight: "680px" },
  merch: { width: "90vw", maxWidth: "760px", height: "calc(85vh - 80px)", maxHeight: "620px" },
  settings: { width: "90vw", maxWidth: "520px", height: "calc(85vh - 80px)", maxHeight: "520px" },
  drawings: { width: "90vw", maxWidth: "680px", height: "calc(85vh - 80px)", maxHeight: "520px" },
  about: { width: "90vw", maxWidth: "720px", height: "calc(85vh - 80px)", maxHeight: "580px" },
  console: { width: "90vw", maxWidth: "600px", height: "calc(85vh - 80px)", maxHeight: "420px" },
  admin: { width: "90vw", maxWidth: "850px", height: "calc(85vh - 80px)", maxHeight: "620px" },
  default: { width: "90vw", maxWidth: "400px", height: "calc(85vh - 80px)", maxHeight: "320px" },
}

const MENUBAR_HEIGHT = 28
const DOCK_HEIGHT = 42

export default function Window({ children, ...props }: WindowProps) {
  const windowRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const startPos = useRef({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)

  const { onMove, onFocus, onMinimize, onMaximize, onClose } = props

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleMove = useCallback(
    (id: string, x: number, y: number) => {
      onMove(id, x, y)
    },
    [onMove],
  )

  const handleFocus = useCallback(() => {
    onFocus()
  }, [onFocus])

  const handleMinimize = useCallback(() => {
    onMinimize()
  }, [onMinimize])

  const handleMaximize = useCallback(() => {
    onMaximize()
  }, [onMaximize])

  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    const handleStart = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest(".macos-titlebar")) return
      // Don't drag when clicking traffic lights
      if (target.closest(".traffic-lights")) return

      isDragging.current = true
      const rect = windowRef.current?.getBoundingClientRect()
      if (!rect) return

      if ("touches" in e) {
        const touch = e.touches[0]
        startPos.current = {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
        }
      } else {
        startPos.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        }
      }
      handleFocus()
    }

    const handleMoveEvent = (e: MouseEvent | TouchEvent) => {
      if (!isDragging.current || props.isMaximized) return

      let clientX, clientY
      if ("touches" in e) {
        const touch = e.touches[0]
        clientX = touch.clientX
        clientY = touch.clientY
      } else {
        clientX = e.clientX
        clientY = e.clientY
      }

      const newLeft = clientX - startPos.current.x
      const newTop = clientY - startPos.current.y

      const maxX = window.innerWidth - (windowRef.current?.offsetWidth || 0)
      const maxY = window.innerHeight - (windowRef.current?.offsetHeight || 0) - DOCK_HEIGHT

      const boundedLeft = Math.max(0, Math.min(newLeft, maxX))
      const boundedTop = Math.max(MENUBAR_HEIGHT, Math.min(newTop, maxY))

      handleMove(props.id, boundedLeft, boundedTop)
    }

    const handleEnd = () => {
      isDragging.current = false
    }

    const windowElement = windowRef.current
    if (windowElement) {
      windowElement.addEventListener("mousedown", handleStart)
      windowElement.addEventListener("touchstart", handleStart)
      document.addEventListener("mousemove", handleMoveEvent)
      document.addEventListener("touchmove", handleMoveEvent, { passive: false })
      document.addEventListener("mouseup", handleEnd)
      document.addEventListener("touchend", handleEnd)

      return () => {
        windowElement.removeEventListener("mousedown", handleStart)
        windowElement.removeEventListener("touchstart", handleStart)
        document.removeEventListener("mousemove", handleMoveEvent)
        document.removeEventListener("touchmove", handleMoveEvent)
        document.removeEventListener("mouseup", handleEnd)
        document.removeEventListener("touchend", handleEnd)
      }
    }
  }, [props.id, props.isMaximized, handleMove, handleFocus])

  // Clamp window position within viewport
  useEffect(() => {
    if (props.isMaximized) return
    const el = windowRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const maxX = window.innerWidth - rect.width
    const maxY = window.innerHeight - rect.height - DOCK_HEIGHT

    let newX = props.position.x
    let newY = props.position.y

    if (isMobile) {
      newX = Math.max(0, (window.innerWidth - rect.width) / 2)
      newY = Math.max(MENUBAR_HEIGHT, (window.innerHeight - rect.height - DOCK_HEIGHT) / 2)
    } else {
      if (newX > maxX) newX = Math.max(0, maxX)
      if (newY > maxY) newY = Math.max(MENUBAR_HEIGHT, maxY)
      if (newY < MENUBAR_HEIGHT) newY = MENUBAR_HEIGHT
    }

    if (newX !== props.position.x || newY !== props.position.y) {
      handleMove(props.id, newX, newY)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.isMaximized, isMobile])

  if (props.isMinimized) {
    return null
  }

  const windowSize = WINDOW_SIZES[props.id] || WINDOW_SIZES.default

  return (
    <div
      ref={windowRef}
      className={`macos-window window-enter ${props.isFocused ? "focused" : ""} ${props.isMaximized ? "fixed inset-0 m-0" : "absolute"}`}
      style={{
        left: props.isMaximized ? 0 : props.position.x,
        top: props.isMaximized ? MENUBAR_HEIGHT : props.position.y,
        zIndex: props.zIndex,
        width: props.isMaximized ? "100%" : windowSize.width,
        maxWidth: props.isMaximized ? "100%" : windowSize.maxWidth,
        height: props.isMaximized ? `calc(100% - ${MENUBAR_HEIGHT + DOCK_HEIGHT}px)` : windowSize.height,
        maxHeight: props.isMaximized ? `calc(100% - ${MENUBAR_HEIGHT + DOCK_HEIGHT}px)` : windowSize.maxHeight,
        display: "flex",
        flexDirection: "column",
      }}
      onClick={handleFocus}
    >
      {/* Title Bar */}
      <div className="macos-titlebar">
        {/* Window Control Buttons — retro square style */}
        <div className="traffic-lights">
          <button
            className="traffic-light close"
            onClick={(e) => {
              e.stopPropagation()
              handleClose()
            }}
            aria-label="Close"
          >
            <svg viewBox="0 0 12 12" fill="none">
              <path d="M3 3L9 9M9 3L3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
            </svg>
          </button>
          <button
            className="traffic-light minimize"
            onClick={(e) => {
              e.stopPropagation()
              handleMinimize()
            }}
            aria-label="Minimize"
          >
            <svg viewBox="0 0 12 12" fill="none">
              <path d="M2 6H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
            </svg>
          </button>
          <button
            className="traffic-light maximize"
            onClick={(e) => {
              e.stopPropagation()
              handleMaximize()
            }}
            aria-label="Maximize"
          >
            <svg viewBox="0 0 12 12" fill="none">
              <rect x="2" y="2" width="8" height="8" stroke="currentColor" strokeWidth="1.2" fill="none" />
            </svg>
          </button>
        </div>

        {/* Title */}
        <span className="title-text">{props.title}</span>
      </div>

      {/* Window Content */}
      <div className="window-body flex-1">{children}</div>
    </div>
  )
}
