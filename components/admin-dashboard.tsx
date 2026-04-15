"use client"

import { useState } from "react"
import { useDesktop } from "@/contexts/desktop-context"
import { ShieldAlert, LogOut, Trash2, Plus } from "lucide-react"
import type { MerchItem } from "@/contexts/desktop-context"

export default function AdminDashboard({ closeWindow }: { closeWindow: () => void }) {
  const {
    isAuthenticated, logout,
    videos, setVideos, addVideo, removeVideo,
    merchItems, setMerchItems, addMerchItem, removeMerchItem,
  } = useDesktop()

  const [activeTab, setActiveTab] = useState("videos")

  // New video form state
  const [newVideoForm, setNewVideoForm] = useState({ youtubeId: "", title: "", artist: "", description: "", category: "Interviews" })
  // New merch form state
  const [newMerchForm, setNewMerchForm] = useState({ name: "", price: "", description: "", status: "coming-soon" as MerchItem["status"], imageColor: "#6D0078" })

  if (!isAuthenticated) {
    return (
      <div
        style={{
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          height: "100%",
          gap: "12px",
          fontFamily: "'VT323', monospace",
          fontSize: "18px",
          background: "#FAF4EA",
        }}
      >
        <ShieldAlert style={{ width: 48, height: 48, color: "#BB1200" }} />
        <h2 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "12px" }}>ACCESS DENIED</h2>
        <p style={{ color: "#808080" }}>You must be authenticated via Console.</p>
        <button
          onClick={closeWindow}
          style={{
            marginTop: "8px",
            padding: "4px 16px",
            background: "#C8C0B4",
            border: "1px solid #1A1A1A",
            boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
            cursor: "pointer",
            fontFamily: "'VT323', monospace",
            fontSize: "16px",
          }}
        >
          Close Window
        </button>
      </div>
    )
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "4px 8px",
    border: "1px solid #1A1A1A",
    background: "#FAF4EA",
    boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4",
    fontFamily: "'VT323', monospace",
    fontSize: "16px",
    outline: "none",
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Press Start 2P', monospace",
    fontSize: "7px",
    color: "#808080",
    marginBottom: "2px",
    display: "block",
  }

  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding: "6px 12px",
    textAlign: "left" as const,
    fontFamily: "'VT323', monospace",
    fontSize: "16px",
    cursor: "pointer",
    background: active ? "#FAF4EA" : "transparent",
    borderLeft: active ? "3px solid #6D0078" : "3px solid transparent",
    color: active ? "#6D0078" : "#1A1A1A",
    border: "none",
    borderBottom: "1px solid #808080",
    width: "100%",
  })

  return (
    <div style={{ display: "flex", height: "100%", background: "#FAF4EA", fontFamily: "'VT323', monospace" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "160px",
          background: "#C8C0B4",
          borderRight: "1px solid #1A1A1A",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: "8px",
            borderBottom: "1px solid #1A1A1A",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "#6D0078",
          }}
        >
          <ShieldAlert style={{ width: 16, height: 16, flexShrink: 0 }} />
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", lineHeight: "1.4" }}>
            BZR ADMIN
          </span>
        </div>

        <div style={{ flex: 1, overflow: "auto" }}>
          <button style={tabStyle(activeTab === "videos")} onClick={() => setActiveTab("videos")}>
            📹 Manage Videos
          </button>
          <button style={tabStyle(activeTab === "merch")} onClick={() => setActiveTab("merch")}>
            🛒 Manage Merch
          </button>
        </div>

        <div style={{ padding: "8px", borderTop: "1px solid #1A1A1A" }}>
          <button
            onClick={() => { logout(); closeWindow() }}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "4px 8px",
              background: "#BB1200",
              color: "#FEFEFE",
              border: "1px solid #1A1A1A",
              boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 0 rgba(0,0,0,0.3)",
              cursor: "pointer",
              fontFamily: "'VT323', monospace",
              fontSize: "14px",
            }}
          >
            <LogOut style={{ width: 14, height: 14 }} /> Sign Out
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "12px", overflow: "auto", fontSize: "16px" }}>
        {/* ─── Videos Tab ─── */}
        {activeTab === "videos" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px" }}>MANAGE VIDEOS</h3>
              <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", color: "#808080" }}>{videos.length} total</span>
            </div>

            {/* Add new video form */}
            <div
              style={{
                padding: "10px",
                marginBottom: "12px",
                border: "1px solid #1A1A1A",
                background: "#C8C0B4",
                boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
              }}
            >
              <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", marginBottom: "8px", color: "#6D0078" }}>
                + ADD NEW VIDEO
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                <div>
                  <label style={labelStyle}>YouTube ID</label>
                  <input style={inputStyle} value={newVideoForm.youtubeId} onChange={(e) => setNewVideoForm({ ...newVideoForm, youtubeId: e.target.value })} placeholder="e.g. dQw4w9WgXcQ" />
                </div>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select style={inputStyle} value={newVideoForm.category} onChange={(e) => setNewVideoForm({ ...newVideoForm, category: e.target.value })}>
                    <option>Interviews</option>
                    <option>Documentaries</option>
                    <option>Spotlights</option>
                    <option>Reviews</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Title</label>
                  <input style={inputStyle} value={newVideoForm.title} onChange={(e) => setNewVideoForm({ ...newVideoForm, title: e.target.value })} placeholder="Video title" />
                </div>
                <div>
                  <label style={labelStyle}>Artist</label>
                  <input style={inputStyle} value={newVideoForm.artist} onChange={(e) => setNewVideoForm({ ...newVideoForm, artist: e.target.value })} placeholder="Artist name" />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={labelStyle}>Description</label>
                  <input style={inputStyle} value={newVideoForm.description} onChange={(e) => setNewVideoForm({ ...newVideoForm, description: e.target.value })} placeholder="Short description" />
                </div>
              </div>
              <button
                onClick={() => {
                  if (newVideoForm.youtubeId && newVideoForm.title) {
                    addVideo(newVideoForm)
                    setNewVideoForm({ youtubeId: "", title: "", artist: "", description: "", category: "Interviews" })
                  }
                }}
                style={{
                  marginTop: "8px",
                  padding: "4px 16px",
                  background: "#6D0078",
                  color: "#FEFEFE",
                  border: "1px solid #1A1A1A",
                  boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 0 rgba(0,0,0,0.3)",
                  cursor: "pointer",
                  fontFamily: "'VT323', monospace",
                  fontSize: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <Plus style={{ width: 14, height: 14 }} /> Add Video
              </button>
            </div>

            {/* Videos list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {videos.map((video, index) => (
                <div
                  key={video.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 8px",
                    border: "1px solid #1A1A1A",
                    background: index % 2 === 0 ? "#FAF4EA" : "#F0E4D4",
                    boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
                  }}
                >
                  <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", color: "#6D0078", width: "70px", flexShrink: 0 }}>
                    {video.category.toUpperCase().slice(0, 8)}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: "bold", fontSize: "15px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{video.title}</div>
                    <div style={{ fontSize: "13px", color: "#808080" }}>{video.artist} · {video.youtubeId}</div>
                  </div>
                  <input
                    style={{ ...inputStyle, width: "100px", flexShrink: 0, fontSize: "13px" }}
                    value={video.youtubeId}
                    onChange={(e) => {
                      const updated = [...videos]
                      updated[index] = { ...video, youtubeId: e.target.value }
                      setVideos(updated)
                    }}
                    title="YouTube ID"
                  />
                  <button
                    onClick={() => removeVideo(video.id)}
                    style={{
                      padding: "2px 6px",
                      background: "#C8C0B4",
                      border: "1px solid #1A1A1A",
                      boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
                      cursor: "pointer",
                      color: "#BB1200",
                      flexShrink: 0,
                    }}
                    title="Delete video"
                  >
                    <Trash2 style={{ width: 14, height: 14 }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── Merch Tab ─── */}
        {activeTab === "merch" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px" }}>MANAGE MERCH</h3>
              <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", color: "#808080" }}>{merchItems.length} items</span>
            </div>

            {/* Add new merch form */}
            <div
              style={{
                padding: "10px",
                marginBottom: "12px",
                border: "1px solid #1A1A1A",
                background: "#C8C0B4",
                boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
              }}
            >
              <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "7px", marginBottom: "8px", color: "#6D0078" }}>
                + ADD NEW MERCH ITEM
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                <div>
                  <label style={labelStyle}>Name</label>
                  <input style={inputStyle} value={newMerchForm.name} onChange={(e) => setNewMerchForm({ ...newMerchForm, name: e.target.value })} placeholder="Product name" />
                </div>
                <div>
                  <label style={labelStyle}>Price</label>
                  <input style={inputStyle} value={newMerchForm.price} onChange={(e) => setNewMerchForm({ ...newMerchForm, price: e.target.value })} placeholder="e.g. $25" />
                </div>
                <div>
                  <label style={labelStyle}>Status</label>
                  <select style={inputStyle} value={newMerchForm.status} onChange={(e) => setNewMerchForm({ ...newMerchForm, status: e.target.value as MerchItem["status"] })}>
                    <option value="available">Available</option>
                    <option value="coming-soon">Coming Soon</option>
                    <option value="sold-out">Sold Out</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Color</label>
                  <input type="color" style={{ ...inputStyle, height: "28px", padding: "2px" }} value={newMerchForm.imageColor} onChange={(e) => setNewMerchForm({ ...newMerchForm, imageColor: e.target.value })} />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={labelStyle}>Description</label>
                  <input style={inputStyle} value={newMerchForm.description} onChange={(e) => setNewMerchForm({ ...newMerchForm, description: e.target.value })} placeholder="Product description" />
                </div>
              </div>
              <button
                onClick={() => {
                  if (newMerchForm.name && newMerchForm.price) {
                    addMerchItem(newMerchForm)
                    setNewMerchForm({ name: "", price: "", description: "", status: "coming-soon", imageColor: "#6D0078" })
                  }
                }}
                style={{
                  marginTop: "8px",
                  padding: "4px 16px",
                  background: "#6D0078",
                  color: "#FEFEFE",
                  border: "1px solid #1A1A1A",
                  boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 0 rgba(0,0,0,0.3)",
                  cursor: "pointer",
                  fontFamily: "'VT323', monospace",
                  fontSize: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <Plus style={{ width: 14, height: 14 }} /> Add Item
              </button>
            </div>

            {/* Merch items list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {merchItems.map((item, index) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 8px",
                    border: "1px solid #1A1A1A",
                    background: index % 2 === 0 ? "#FAF4EA" : "#F0E4D4",
                    boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
                  }}
                >
                  <div style={{ width: "24px", height: "24px", background: item.imageColor, border: "1px solid #1A1A1A", flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: "bold", fontSize: "15px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name}</div>
                    <div style={{ fontSize: "13px", color: "#808080" }}>{item.price} · {item.status}</div>
                  </div>
                  <select
                    style={{ ...inputStyle, width: "100px", flexShrink: 0, fontSize: "13px" }}
                    value={item.status}
                    onChange={(e) => {
                      const updated = [...merchItems]
                      updated[index] = { ...item, status: e.target.value as MerchItem["status"] }
                      setMerchItems(updated)
                    }}
                  >
                    <option value="available">Available</option>
                    <option value="coming-soon">Coming Soon</option>
                    <option value="sold-out">Sold Out</option>
                  </select>
                  <button
                    onClick={() => removeMerchItem(item.id)}
                    style={{
                      padding: "2px 6px",
                      background: "#C8C0B4",
                      border: "1px solid #1A1A1A",
                      boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
                      cursor: "pointer",
                      color: "#BB1200",
                      flexShrink: 0,
                    }}
                    title="Delete item"
                  >
                    <Trash2 style={{ width: 14, height: 14 }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
