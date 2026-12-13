import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.focusbill.me"),
    title: "FocusBill – Freelance Time Tracker & Invoices for Chrome",
    description: "Track billable hours by client, block distractions and create invoices in Chrome. Try the free billable hours calculator.",
    icons: { icon: "/my_logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <html lang="en"><body className="antialiased">{children}</body></html>;
}
