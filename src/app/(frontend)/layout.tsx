import React from "react"

import { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  return props.children
}
