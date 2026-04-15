"use client"

import React, { useState } from "react"
import { useDesktop } from "@/contexts/desktop-context"

export default function VideosGallery() {
  const { videos } = useDesktop()
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState("All")

  const categories = ["All", ...Array.from(new Set(videos.map((v) => v.category)))]
  const filteredVideos = activeFilter === "All"
    ? videos
    : videos.filter((v) => v.category === activeFilter)

  return (
    <div
      style={{
        fontFamily: "'VT323', 'Courier New', monospace",
        fontSize: "16px",
        color: "#1A1A1A",
        background: "#FAF4EA",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Toolbar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          padding: "4px 8px",
          background: "#C8C0B4",
          borderBottom: "1px solid #1A1A1A",
          boxShadow: "inset 0 -1px 0 #808080, inset 0 1px 0 #F4EDE4",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "7px",
            marginRight: "8px",
          }}
        >
          FILTER:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            style={{
              padding: "2px 8px",
              fontFamily: "'VT323', monospace",
              fontSize: "14px",
              background: activeFilter === cat ? "#6D0078" : "#D8D0C4",
              color: activeFilter === cat ? "#FEFEFE" : "#1A1A1A",
              border: "1px solid #1A1A1A",
              boxShadow: activeFilter === cat
                ? "inset 1px 1px 0 #808080, inset -1px -1px 0 #F4EDE4"
                : "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
        <span
          style={{
            marginLeft: "auto",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "7px",
            color: "#808080",
          }}
        >
          {filteredVideos.length} VIDEO{filteredVideos.length !== 1 ? "S" : ""}
        </span>
      </div>

      {/* Video player area (when a video is selected) */}
      {selectedVideo && (
        <div
          style={{
            padding: "8px",
            background: "#1A1A1A",
            borderBottom: "1px solid #1A1A1A",
          }}
        >
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              border: "2px solid #808080",
              boxShadow: "inset 1px 1px 0 #404040",
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
              title="BZR Video Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "4px",
            }}
          >
            <button
              onClick={() => setSelectedVideo(null)}
              style={{
                padding: "2px 12px",
                fontFamily: "'VT323', monospace",
                fontSize: "14px",
                background: "#C8C0B4",
                color: "#1A1A1A",
                border: "1px solid #1A1A1A",
                boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080",
                cursor: "pointer",
              }}
            >
              ✕ Close Player
            </button>
          </div>
        </div>
      )}

      {/* Video Grid */}
      <div
        style={{
          flex: 1,
          padding: "12px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "12px",
          alignContent: "start",
          overflowY: "auto",
        }}
      >
        {filteredVideos.map((video) => (
          <div
            key={video.id}
            onClick={() => setSelectedVideo(video.youtubeId)}
            style={{
              border: "1px solid #1A1A1A",
              background: selectedVideo === video.youtubeId ? "#E0D0BC" : "#FAF4EA",
              boxShadow: "inset 1px 1px 0 #F4EDE4, inset -1px -1px 0 #808080, 2px 2px 0 rgba(0,0,0,0.15)",
              cursor: "pointer",
              overflow: "hidden",
              transition: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.background = "#E0D0BC"
            }}
            onMouseLeave={(e) => {
              if (selectedVideo !== video.youtubeId) {
                (e.currentTarget as HTMLDivElement).style.background = "#FAF4EA"
              }
            }}
          >
            {/* Thumbnail */}
            <div
              style={{
                width: "100%",
                aspectRatio: "16/9",
                background: "#1A1A1A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                borderBottom: "1px solid #1A1A1A",
                overflow: "hidden",
              }}
            >
              <img
                src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                alt={video.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              {/* Play icon overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(0,0,0,0.3)",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#6D0078",
                    border: "2px solid #FEFEFE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    color: "#FEFEFE",
                  }}
                >
                  ▶
                </div>
              </div>
            </div>

            {/* Info */}
            <div style={{ padding: "8px" }}>
              <div
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "7px",
                  color: "#6D0078",
                  marginBottom: "4px",
                }}
              >
                {video.category.toUpperCase()}
              </div>
              <div
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "8px",
                  marginBottom: "4px",
                  lineHeight: "1.4",
                }}
              >
                {video.title}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#BB1200",
                  marginBottom: "2px",
                }}
              >
                {video.artist}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "#808080",
                  lineHeight: "1.3",
                }}
              >
                {video.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Status bar */}
      <div
        style={{
          padding: "2px 8px",
          background: "#C8C0B4",
          borderTop: "1px solid #1A1A1A",
          boxShadow: "inset 0 1px 0 #F4EDE4",
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "7px",
          color: "#808080",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{filteredVideos.length} items</span>
        <span>BZR VIDEO ARCHIVE</span>
      </div>
    </div>
  )
}
