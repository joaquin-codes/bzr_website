"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export interface DesktopFile {
  id: string
  name: string
  type: "drawing" | "image"
  content: string
  createdAt: Date
}

export interface BzrVideo {
  id: string
  youtubeId: string
  title: string
  artist: string
  description: string
  category: string
}

export interface MerchItem {
  id: string
  name: string
  price: string
  description: string
  status: "available" | "coming-soon" | "sold-out"
  imageColor: string
}

interface DesktopContextType {
  wallpaper: string
  setWallpaper: (url: string) => void
  files: DesktopFile[]
  addFile: (file: Omit<DesktopFile, "id" | "createdAt">) => void
  deleteFile: (id: string) => void
  setFileAsWallpaper: (id: string) => void

  isAuthenticated: boolean
  login: (password: string) => boolean
  logout: () => void

  backgroundColor: string
  setBackgroundColor: (color: string) => void

  videos: BzrVideo[]
  setVideos: React.Dispatch<React.SetStateAction<BzrVideo[]>>
  addVideo: (video: Omit<BzrVideo, "id">) => void
  removeVideo: (id: string) => void

  merchItems: MerchItem[]
  setMerchItems: React.Dispatch<React.SetStateAction<MerchItem[]>>
  addMerchItem: (item: Omit<MerchItem, "id">) => void
  removeMerchItem: (id: string) => void

  wallpapersArray: string[]
  setWallpapersArray: (data: string[]) => void
}

const DesktopContext = createContext<DesktopContextType | null>(null)

const defaultWallpapers = [
  "", // Will use CSS pattern fallback
]

const defaultVideos: BzrVideo[] = [
  { id: "v1", youtubeId: "dQw4w9WgXcQ", title: "Interview with Melt-Banana", artist: "Melt-Banana", description: "A deep dive into the Japanese noise rock legends' creative process", category: "Interviews" },
  { id: "v2", youtubeId: "dQw4w9WgXcQ", title: "The Rise of Shoegaze", artist: "Various", description: "Exploring the resurgence of shoegaze in the underground scene", category: "Documentaries" },
  { id: "v3", youtubeId: "dQw4w9WgXcQ", title: "Bedroom Producer Spotlight", artist: "Burial", description: "How bedroom producers are reshaping electronic music", category: "Spotlights" },
  { id: "v4", youtubeId: "dQw4w9WgXcQ", title: "Lo-Fi Hip Hop Origins", artist: "Nujabes", description: "Tracing the roots of lo-fi hip hop and its cultural impact", category: "Documentaries" },
  { id: "v5", youtubeId: "dQw4w9WgXcQ", title: "Post-Punk Revival", artist: "Fontaines D.C.", description: "The Irish post-punk band on authenticity and chaos", category: "Interviews" },
  { id: "v6", youtubeId: "dQw4w9WgXcQ", title: "Noise Music Explained", artist: "Merzbow", description: "Understanding the art of noise with one of its pioneers", category: "Spotlights" },
  { id: "v7", youtubeId: "dQw4w9WgXcQ", title: "DIY Cassette Culture", artist: "Various", description: "Inside the world of cassette tape labels and lo-fi recording", category: "Documentaries" },
  { id: "v8", youtubeId: "dQw4w9WgXcQ", title: "Math Rock Masterclass", artist: "Toe", description: "Japanese math rock legends break down their compositions", category: "Interviews" },
]

const defaultMerchItems: MerchItem[] = [
  { id: "m1", name: "BZR Logo Tee", price: "$25", description: "Classic BZR speech bubble logo on black tee", status: "coming-soon", imageColor: "#6D0078" },
  { id: "m2", name: "Spiral Hoodie", price: "$45", description: "Oversized hoodie with BZR spiral embroidery", status: "coming-soon", imageColor: "#BB1200" },
  { id: "m3", name: "Asterisk Beanie", price: "$18", description: "Knit beanie with embroidered asterisk", status: "coming-soon", imageColor: "#A8A100" },
  { id: "m4", name: "BZR Sticker Pack", price: "$8", description: "Set of 6 die-cut vinyl stickers", status: "coming-soon", imageColor: "#4A9F6E" },
  { id: "m5", name: "Gawlix Poster", price: "$15", description: '18x24" poster — limited edition print', status: "coming-soon", imageColor: "#1A1A1A" },
  { id: "m6", name: "Interview Zine Vol.1", price: "$12", description: "Print zine with exclusive interview excerpts", status: "coming-soon", imageColor: "#6D0078" },
]

export function DesktopProvider({ children }: { children: React.ReactNode }) {
  const [currentWallpaper, setCurrentWallpaper] = useState(defaultWallpapers[0])
  const [files, setFiles] = useState<DesktopFile[]>([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [wallpapersArray, setWallpapersArray] = useState<string[]>(defaultWallpapers)
  const [videos, setVideos] = useState<BzrVideo[]>(defaultVideos)
  const [merchItems, setMerchItems] = useState<MerchItem[]>(defaultMerchItems)
  const [backgroundColor, setBackgroundColor] = useState<string>("#402244") // Muted Purple default

  const addFile = (file: Omit<DesktopFile, "id" | "createdAt">) => {
    setFiles((prev) => [
      ...prev,
      {
        ...file,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
      },
    ])
  }

  const deleteFile = (id: string) => {
    setFiles((prev) => prev.filter((file) => file.id !== id))
  }

  const setFileAsWallpaper = (id: string) => {
    const file = files.find((f) => f.id === id)
    if (file) {
      setCurrentWallpaper(file.content)
    }
  }

  // TODO: Replace this hardcoded login with actual Google Auth logic later
  const login = (password: string) => {
    if (password === "admin123") {
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
  }

  const addVideo = (video: Omit<BzrVideo, "id">) => {
    setVideos((prev) => [
      ...prev,
      { ...video, id: "v" + Math.random().toString(36).substr(2, 9) },
    ])
  }

  const removeVideo = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id))
  }

  const addMerchItem = (item: Omit<MerchItem, "id">) => {
    setMerchItems((prev) => [
      ...prev,
      { ...item, id: "m" + Math.random().toString(36).substr(2, 9) },
    ])
  }

  const removeMerchItem = (id: string) => {
    setMerchItems((prev) => prev.filter((m) => m.id !== id))
  }

  return (
    <DesktopContext.Provider
      value={{
        wallpaper: currentWallpaper,
        setWallpaper: setCurrentWallpaper,
        files,
        addFile,
        deleteFile,
        setFileAsWallpaper,
        isAuthenticated,
        login,
        logout,
        backgroundColor,
        setBackgroundColor,
        videos,
        setVideos,
        addVideo,
        removeVideo,
        merchItems,
        setMerchItems,
        addMerchItem,
        removeMerchItem,
        wallpapersArray,
        setWallpapersArray,
      }}
    >
      {children}
    </DesktopContext.Provider>
  )
}

export function useDesktop() {
  const context = useContext(DesktopContext)
  if (!context) {
    throw new Error("useDesktop must be used within a DesktopProvider")
  }
  return context
}
