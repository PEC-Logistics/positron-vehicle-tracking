import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Positron Vehicle Tracking", description: "Dispatch and vehicle tracking workspace for Positron Engineering Corporation." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
