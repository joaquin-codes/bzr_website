"use client"

import type React from "react"
import { useRef, useState, useEffect, useCallback } from "react"
import { useDesktop } from "@/contexts/desktop-context"
import { Save, Undo2, Redo2, Trash2, Pen, Eraser } from "lucide-react"

const colors = [
  "#000000", "#808080", "#800000", "#808000",
  "#008000", "#008080", "#000080", "#800080",
  "#808040", "#004040", "#0080FF", "#004080",
  "#8000FF", "#804000", "#FFFFFF", "#C0C0C0",
  "#FF0000", "#FFFF00", "#00FF00", "#00FFFF",
  "#0000FF", "#FF00FF", "#FFFF80", "#00FF80",
  "#80FFFF", "#8080FF", "#FF0080", "#FF8040",
]

export default function Paint() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [color, setColor] = useState("#000000")
  const [tool, setTool] = useState("brush")
  const [brushSize, setBrushSize] = useState(2)
  const { addFile } = useDesktop()

  const undoStack = useRef<ImageData[]>([])
  const redoStack = useRef<ImageData[]>([])

  const saveCanvasState = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (canvas && ctx) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      undoStack.current.push(imageData)
      if (undoStack.current.length > 30) {
        undoStack.current.shift()
      }
      redoStack.current = []
    }
  }, [])

  const undo = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (canvas && ctx && undoStack.current.length > 0) {
      const currentState = ctx.getImageData(0, 0, canvas.width, canvas.height)
      redoStack.current.push(currentState)
      const previousState = undoStack.current.pop()!
      ctx.putImageData(previousState, 0, 0)
    }
  }, [])

  const redo = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (canvas && ctx && redoStack.current.length > 0) {
      const currentState = ctx.getImageData(0, 0, canvas.width, canvas.height)
      undoStack.current.push(currentState)
      const nextState = redoStack.current.pop()!
      ctx.putImageData(nextState, 0, 0)
    }
  }, [])

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (canvas && ctx) {
      saveCanvasState()
      ctx.fillStyle = "#FFFFFF"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [saveCanvasState])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (context && canvas) {
      canvas.width = 800
      canvas.height = 600
      context.fillStyle = "#FFFFFF"
      context.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "z") {
        e.preventDefault()
        undo()
      } else if (e.ctrlKey && e.key === "y") {
        e.preventDefault()
        redo()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [undo, redo])

  const getCanvasPoint = (e: React.TouchEvent | React.MouseEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return null

    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height

    if ("touches" in e) {
      const touch = e.touches[0]
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      }
    } else {
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      }
    }
  }

  const startDrawing = (e: React.TouchEvent | React.MouseEvent) => {
    const point = getCanvasPoint(e)
    if (!point) return

    const context = canvasRef.current?.getContext("2d")
    if (context) {
      saveCanvasState()
      setIsDrawing(true)
      context.beginPath()
      context.moveTo(point.x, point.y)
    }
  }

  const draw = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDrawing) return
    const point = getCanvasPoint(e)
    if (!point) return

    const context = canvasRef.current?.getContext("2d")
    if (context) {
      context.lineTo(point.x, point.y)
      context.strokeStyle = tool === "eraser" ? "#FFFFFF" : color
      context.lineWidth = tool === "eraser" ? brushSize * 5 : brushSize
      context.lineCap = "round"
      context.stroke()
    }
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const saveDrawing = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const tempCanvas = document.createElement("canvas")
      tempCanvas.width = canvas.width
      tempCanvas.height = canvas.height
      const tempCtx = tempCanvas.getContext("2d")

      if (tempCtx) {
        tempCtx.fillStyle = "#FFFFFF"
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height)
        tempCtx.drawImage(canvas, 0, 0)

        const dataUrl = tempCanvas.toDataURL()
        const name = `Drawing ${new Date().toLocaleString()}`
        addFile({
          name,
          type: "drawing",
          content: dataUrl,
        })
        alert("Drawing saved successfully!")
      }
    }
  }

  const toolBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: "3px 6px",
    background: active ? "#FAF4EA" : "#C8C0B4",
    border: "1px solid #1A1A1A",
    boxShadow: active
      ? "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4"
      : "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  })

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#C8C0B4",
      }}
    >
      {/* Retro Menu Bar */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          padding: "2px 8px",
          background: "#C8C0B4",
          borderBottom: "1px solid #1A1A1A",
          fontFamily: "'VT323', monospace",
          fontSize: "15px",
          alignItems: "center",
        }}
      >
        <span style={{ cursor: "pointer" }}>File</span>
        <span style={{ cursor: "pointer" }}>Edit</span>
        <span style={{ cursor: "pointer" }}>View</span>
        <span style={{ cursor: "pointer" }}>Image</span>
        <span style={{ cursor: "pointer" }}>Options</span>
        <span style={{ cursor: "pointer" }}>Help</span>
      </div>

      {/* ─── Prominent Save Bar ─── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "4px 8px",
          background: "#1A1A1A",
          borderBottom: "2px solid #6D0078",
          gap: "8px",
        }}
      >
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", color: "#4A9F6E", letterSpacing: "1px" }}>
          ✦ BZR PAINT
        </span>
        <button
          onClick={saveDrawing}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 14px",
            background: "#6D0078",
            color: "#FEFEFE",
            border: "2px solid #FEFEFE",
            boxShadow: "0 0 0 1px #6D0078, inset 1px 1px 0 rgba(255,255,255,0.25), 2px 2px 0 #3A003F",
            cursor: "pointer",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "8px",
            letterSpacing: "0.5px",
            transition: "background 0.1s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#9B00AA" }}
          onMouseLeave={e => { e.currentTarget.style.background = "#6D0078" }}
          onMouseDown={e => { e.currentTarget.style.background = "#4A0055" }}
          onMouseUp={e => { e.currentTarget.style.background = "#9B00AA" }}
        >
          <Save className="w-3 h-3" /> SAVE DRAWING
        </button>
      </div>

      {/* Toolbar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "2px 4px",
          background: "#C8C0B4",
          borderBottom: "1px solid #808080",
          gap: "4px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
          {/* Tool buttons */}
          <button
            style={toolBtnStyle(tool === "brush")}
            onClick={() => setTool("brush")}
            title="Brush"
          >
            <Pen className="w-4 h-4" />
          </button>
          <button
            style={toolBtnStyle(tool === "eraser")}
            onClick={() => setTool("eraser")}
            title="Eraser"
          >
            <Eraser className="w-4 h-4" />
          </button>

          {/* Separator */}
          <div style={{ width: "2px", height: "20px", background: "#808080", borderRight: "1px solid #F4EDE4", margin: "0 4px" }} />

          {/* Brush size */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <div
              style={{
                width: `${Math.min(brushSize + 2, 16)}px`,
                height: `${Math.min(brushSize + 2, 16)}px`,
                background: "#1A1A1A",
                borderRadius: "0",
              }}
            />
            <input
              type="range"
              min="1"
              max="20"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              style={{ width: "60px", accentColor: "#6D0078" }}
              title={`Brush size: ${brushSize}px`}
            />
            <span
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "14px",
                color: "#1A1A1A",
                width: "28px",
              }}
            >
              {brushSize}px
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
          <button style={toolBtnStyle(false)} onClick={undo} title="Undo (Ctrl+Z)">
            <Undo2 className="w-4 h-4" />
          </button>
          <button style={toolBtnStyle(false)} onClick={redo} title="Redo (Ctrl+Y)">
            <Redo2 className="w-4 h-4" />
          </button>
          <button style={toolBtnStyle(false)} onClick={clearCanvas} title="Clear canvas">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        style={{
          flex: 1,
          position: "relative",
          background: "#FFFFFF",
          border: "1px solid #1A1A1A",
          margin: "2px",
          boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseOut={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>

      {/* Color palette — retro style */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1px",
          padding: "4px 8px",
          background: "#C8C0B4",
          borderTop: "1px solid #1A1A1A",
          overflowX: "auto",
          flexWrap: "wrap",
        }}
      >
        {colors.map((c) => (
          <button
            key={c}
            style={{
              width: "18px",
              height: "18px",
              backgroundColor: c,
              border: color === c ? "2px solid #6D0078" : "1px solid #1A1A1A",
              cursor: "pointer",
              flexShrink: 0,
            }}
            onClick={() => setColor(c)}
          />
        ))}
      </div>

      {/* Status bar */}
      <div
        style={{
          padding: "1px 8px",
          background: "#C8C0B4",
          borderTop: "1px solid #808080",
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "7px",
          color: "#808080",
        }}
      >
        For Help, click Help Topics on the Help Menu.
      </div>
    </div>
  )
}
