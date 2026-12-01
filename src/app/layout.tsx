import type { Metadata } from "next";
import "../index.css";

export const metadata: Metadata = {
  title: "Beau Yancey",
  description: "Hi, I'm Beau Yancey — a software engineer building practical and elegant software with React, TypeScript, and modern web technologies.",
  icons: "/favicon.png"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
