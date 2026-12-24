import Navbar from "@/components/Navbar"
import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    verification: { google: "n58PT1bs3iwlndMPQw9dmukj4FrI8sIHojq7Y6ze_V0" },
    metadataBase: new URL("https://www.focusbill.me"),
    title: "FocusBill – Freelance Time Tracker & Invoices for Chrome",
    description: "Track billable hours by client, block distractions and create invoices in Chrome. Try the free billable hours calculator.",
    icons: { icon: "/my_logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <html lang="en"><head><link rel="stylesheet" href="/sitebar.css"/></head><body className="antialiased"><Navbar/>{children}
    <footer className="sitefoot"><a href="/">FocusBill home</a><a href="/#how-it-works">How it works</a><a href="/#solution">Features</a><a href="/tools">Tools</a><a href="/pulse">Pulse</a><a href="/blog">Blog</a><a href="/pulse/feed.xml">RSS</a><a href="/support">Support</a><a href="/privacy-policy">Privacy</a></footer><Script src="/metrics.js" strategy="afterInteractive" /></body></html>;
}
