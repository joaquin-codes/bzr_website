"use client"
/* eslint-disable @next/next/no-img-element */
import type React from "react"

import { useState, useEffect } from "react"
import { useDesktop } from "@/contexts/desktop-context"
import { Trash2, Image as PictureIcon } from "lucide-react"

export default function DrawingsFolder() {
  const { files, deleteFile, setFileAsWallpaper } = useDesktop()
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; fileId: string } | null>(null)

  useEffect(() => {
    const handleClickOutside = () => setContextMenu(null)
    window.addEventListener("click", handleClickOutside)
    return () => window.removeEventListener("click", handleClickOutside)
  }, [])

  const handleContextMenu = (e: React.MouseEvent, fileId: string) => {
    e.preventDefault()
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      fileId,
    })
  }

  const drawings = files.filter((f) => f.type === "drawing")

  return (
    <div className="p-5">
      <h2 className="text-lg font-bold text-gray-900 mb-1">Drawings</h2>
      <p className="text-sm text-gray-500 mb-4">
        {drawings.length === 0 ? "No drawings yet — create one in Paint!" : `${drawings.length} drawing${drawings.length > 1 ? "s" : ""}`}
      </p>
      <div className="grid grid-cols-3 gap-3">
        {drawings.map((file) => (
          <div
            key={file.id}
            className="relative group cursor-pointer"
            onContextMenu={(e) => handleContextMenu(e, file.id)}
          >
            <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 transition-all hover:shadow-md">
              <img src={file.content || "/placeholder.svg"} alt={file.name} className="w-full h-full object-cover" />
            </div>
            <p className="mt-1.5 text-[11px] text-gray-600 truncate">{file.name}</p>
          </div>
        ))}
      </div>

      {contextMenu && (
        <div
          className="macos-context-menu fixed z-50"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => {
              setFileAsWallpaper(contextMenu.fileId)
              setContextMenu(null)
            }}
          >
            <PictureIcon className="w-4 h-4" />
            Set as Wallpaper
          </button>
          <button
            className="text-red-600"
            onClick={() => {
              deleteFile(contextMenu.fileId)
              setContextMenu(null)
            }}
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      )}
    </div>
  )
}
