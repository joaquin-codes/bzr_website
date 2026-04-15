"use client"

import { useRef, useEffect, useState } from "react"
import type { LucideIcon } from "lucide-react"

interface DesktopIconProps {
  id: string
  left: number
  top: number
  icon: LucideIcon
  label: string
  color: string
  onDoubleClick: () => void
  onDragEnd: (id: string, left: number, top: number) => void
}

export default function DesktopIcon({
  id,
  left,
  top,
  icon: Icon,
  label,
  color,
  onDoubleClick,
  onDragEnd,
}: DesktopIconProps) {
  const iconRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const hasMoved = useRef(false)
  const startPos = useRef({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const touchTimeout = useRef<NodeJS.Timeout | null>(null)
  const lastTapTime = useRef(0)
  const [position, setPosition] = useState({ left, top })

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    setPosition({ left, top })
  }, [left, top])

  useEffect(() => {
    const icon = iconRef.current
    if (!icon) return

    const MENUBAR_HEIGHT = 28
    const DOCK_HEIGHT = 70

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault()
      const touch = e.touches[0]
      startPos.current = {
        x: touch.clientX - position.left,
        y: touch.clientY - position.top,
      }
      hasMoved.current = false

      if (touchTimeout.current) {
        clearTimeout(touchTimeout.current)
      }

      touchTimeout.current = setTimeout(() => {
        isDragging.current = true
        icon.style.opacity = "0.7"
        icon.style.transform = "scale(1.05)"
      }, 300)
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return
      hasMoved.current = true

      const touch = e.touches[0]
      const newLeft = touch.clientX - startPos.current.x
      const newTop = touch.clientY - startPos.current.y

      const maxX = window.innerWidth - icon.offsetWidth
      const maxY = window.innerHeight - icon.offsetHeight - DOCK_HEIGHT

      const boundedLeft = Math.max(0, Math.min(newLeft, maxX))
      const boundedTop = Math.max(MENUBAR_HEIGHT, Math.min(newTop, maxY))

      setPosition({ left: boundedLeft, top: boundedTop })
    }

    const handleTouchEnd = () => {
      if (touchTimeout.current) {
        clearTimeout(touchTimeout.current)
      }

      icon.style.opacity = "1"
      icon.style.transform = ""

      if (isDragging.current) {
        onDragEnd(id, position.left, position.top)
        isDragging.current = false
      } else {
        const now = Date.now()
        if (isMobile) {
          onDoubleClick()
        } else if (now - lastTapTime.current < 300) {
          onDoubleClick()
        }
        lastTapTime.current = now
      }
    }

    const handleMouseDown = (e: MouseEvent) => {
      if (isMobile) return
      isDragging.current = true
      hasMoved.current = false
      startPos.current = {
        x: e.clientX - position.left,
        y: e.clientY - position.top,
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || isMobile) return
      hasMoved.current = true

      const newLeft = e.clientX - startPos.current.x
      const newTop = e.clientY - startPos.current.y

      const maxX = window.innerWidth - icon.offsetWidth
      const maxY = window.innerHeight - icon.offsetHeight - DOCK_HEIGHT

      const boundedLeft = Math.max(0, Math.min(newLeft, maxX))
      const boundedTop = Math.max(MENUBAR_HEIGHT, Math.min(newTop, maxY))

      setPosition({ left: boundedLeft, top: boundedTop })
    }

    const handleMouseUp = () => {
      if (isDragging.current) {
        onDragEnd(id, position.left, position.top)
        isDragging.current = false
      }
    }

    icon.addEventListener("touchstart", handleTouchStart, { passive: false })
    window.addEventListener("touchmove", handleTouchMove, { passive: true })
    window.addEventListener("touchend", handleTouchEnd)

    if (!isMobile) {
      icon.addEventListener("mousedown", handleMouseDown)
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      icon.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleTouchEnd)

      if (!isMobile) {
        icon.removeEventListener("mousedown", handleMouseDown)
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mouseup", handleMouseUp)
      }

      if (touchTimeout.current) {
        clearTimeout(touchTimeout.current)
      }
    }
  }, [id, onDragEnd, onDoubleClick, isMobile, position])

  return (
    <div
      ref={iconRef}
      className="desktop-icon absolute touch-none"
      style={{
        left: position.left,
        top: position.top,
      }}
      onDoubleClick={isMobile ? undefined : onDoubleClick}
    >
      <div
        className="desktop-icon-img"
        style={{
          background: color,
          border: "1px solid #1A1A1A",
          boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 0 rgba(0,0,0,0.2)",
        }}
      >
        <Icon className="w-6 h-6 text-white" strokeWidth={1.8} />
      </div>
      <span className="desktop-icon-label">
        {label}
      </span>
    </div>
  )
}
