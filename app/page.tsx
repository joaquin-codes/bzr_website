"use client"

import Desktop from "@/components/desktop"
import { ClippyProvider } from "@react95/clippy"
import ClippyAgent from "@/components/clippy-agent"

export default function Home() {
  return (
    <ClippyProvider>
      <Desktop />
      <ClippyAgent />
    </ClippyProvider>
  )
}

