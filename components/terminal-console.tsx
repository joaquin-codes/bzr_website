"use client"

import { useState, useRef, useEffect, KeyboardEvent } from "react"
import { useDesktop } from "@/contexts/desktop-context"

interface TerminalConsoleProps {
  openWindow: (id: string) => void
}

interface LogLine {
  id: string
  text: string
  type: "system" | "user" | "error" | "success"
}

export default function TerminalConsole({ openWindow }: TerminalConsoleProps) {
  const { login, isAuthenticated } = useDesktop()
  const [history, setHistory] = useState<LogLine[]>([
    { id: "1", text: "BZR Console v1.0.0 — That's Bizarre!", type: "system" },
    { id: "2", text: "Type 'help' for available commands.", type: "system" },
  ])
  const [input, setInput] = useState("")
  
  // Login flow state
  const [authMode, setAuthMode] = useState<"none" | "username" | "password">("none")
  const [_tempUsername, setTempUsername] = useState("")

  const containerRef = useRef<HTMLDivElement>(null)

  // Auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [history, authMode])

  const addLog = (text: string, type: "system" | "user" | "error" | "success" = "system") => {
    setHistory((prev) => [...prev, { id: Date.now() + Math.random().toString(), text, type }])
  }

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim()
    if (!trimmedCmd) return

    if (authMode === "none") {
      addLog(`guest@bzr:~$ ${trimmedCmd}`, "user")
      
      const lowerCmd = trimmedCmd.toLowerCase()
      if (lowerCmd === "help") {
        addLog("Available commands: help, echo, clear, admin, about")
      } else if (lowerCmd.startsWith("echo ")) {
        addLog(trimmedCmd.slice(5))
      } else if (lowerCmd === "clear") {
        setHistory([])
      } else if (lowerCmd === "about") {
        addLog("═══════════════════════════════════", "system")
        addLog("BZR — That's Bizarre!", "success")
        addLog("A YouTube channel for niche music.", "system")
        addLog("═══════════════════════════════════", "system")
      } else if (lowerCmd === "admin" || lowerCmd === "login" || lowerCmd === "sudo") {
        if (isAuthenticated) {
          addLog("You are already logged in.", "system")
          setTimeout(() => openWindow("admin"), 500)
        } else {
          setAuthMode("username")
          setTempUsername("")
        }
      } else {
        addLog(`Command not found: ${trimmedCmd}`, "error")
      }
    } else if (authMode === "username") {
      addLog(`Username: ${trimmedCmd}`, "user")
      setTempUsername(trimmedCmd)
      setAuthMode("password")
    } else if (authMode === "password") {
      addLog(`Password: ********`, "user")
      const success = login(trimmedCmd)
      if (success) {
        addLog("Authentication successful. Granting admin access...", "success")
        setAuthMode("none")
        setTimeout(() => openWindow("admin"), 800)
      } else {
        addLog("Authentication failed. Invalid password.", "error")
        setAuthMode("none")
      }
    }

    setInput("")
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input)
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#0A0A0A",
        color: "#4A9F6E",
        fontFamily: "'VT323', 'Courier New', monospace",
        fontSize: "16px",
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "12px",
        overflow: "hidden",
      }}
    >
      <div style={{ flex: 1, overflowY: "auto" }} ref={containerRef}>
        {history.map((line) => (
          <div
            key={line.id}
            style={{
              minHeight: "20px",
              marginBottom: "2px",
              lineHeight: "1.4",
              wordBreak: "break-all",
              color:
                line.type === "error" ? "#BB1200" :
                line.type === "success" ? "#4A9F6E" :
                line.type === "user" ? "#A8A100" :
                "#4A9F6E",
            }}
          >
            {line.text}
          </div>
        ))}

        {/* Current Prompt */}
        <div style={{ display: "flex", marginTop: "4px" }}>
          <span style={{ color: "#6D0078", marginRight: "8px", flexShrink: 0 }}>
            {authMode === "none" ? "guest@bzr:~$" : authMode === "username" ? "Username:" : "Password:"}
          </span>
          <input
            type={authMode === "password" ? "password" : "text"}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              flex: 1,
              backgroundColor: "transparent",
              border: "none",
              outline: "none",
              color: "#4A9F6E",
              fontFamily: "'VT323', 'Courier New', monospace",
              fontSize: "16px",
              minWidth: 0,
              caretColor: "#4A9F6E",
            }}
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  )
}
