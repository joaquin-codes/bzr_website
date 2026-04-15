import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BZR — That's Bizarre!",
  description: "BZR is a YouTube channel dedicated to interviewing niche music artists. Discover underground talent through in-depth conversations and exclusive content.",
  keywords: ["BZR", "music interviews", "underground music", "niche artists", "YouTube"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          fontFamily: "'VT323', 'Courier New', monospace",
          margin: 0,
          padding: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}
