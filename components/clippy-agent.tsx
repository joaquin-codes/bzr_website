"use client"

import { useEffect } from "react"
import { useClippy } from "@react95/clippy"

const BZR_MESSAGES = [
  "Welcome to the BZR network.",
  "Check out the latest merch in the store.",
  "Did you know you can change your background color in Settings?",
  "Don't forget to save your masterpieces in Paint.",
  "Watching a video? Try maximizing the window.",
  "Error 404: Sleep not found. Need more music.",
  "The terminal requires an 'admin' command to access.",
  "Are you listening to Melt-Banana?",
  "Make sure your audio is turned up.",
  "I am definitely not a paperclip. I am a highly advanced BZR intelligence.",
]

export default function ClippyAgent() {
  const { clippy } = useClippy()

  useEffect(() => {
    if (clippy) {
      clippy.show()
      
      const saySomething = () => {
        const msg = BZR_MESSAGES[Math.floor(Math.random() * BZR_MESSAGES.length)]
        clippy.speak(msg)
        clippy.animate()
      }

      // Speak immediately after 2 seconds
      const initialTimeout = setTimeout(saySomething, 2000)

      // Then speak every 30 seconds
      const interval = setInterval(saySomething, 30000)

      return () => {
        clearTimeout(initialTimeout)
        clearInterval(interval)
      }
    }
  }, [clippy])

  return null
}
