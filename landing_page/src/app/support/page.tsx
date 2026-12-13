import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata = {
    title: "FocusBill support | Time tracking, invoices and sync",
    description: "Get help with FocusBill for Chrome. Find unbilled work, export a backup, troubleshoot sync or contact the developer.",
    alternates: { canonical: "/support" },
};

export default function Support() {
    return <main className="max-w-3xl mx-auto px-6 py-32 space-y-6 text-lg leading-relaxed">
        <Navbar />
        <Link className="text-emerald-300" href="/">← FocusBill</Link>
        <h1 className="text-5xl font-bold">FocusBill support</h1>
        <p>For help, email <a className="underline" href="mailto:aslkarim6@gmail.com">aslkarim6@gmail.com</a> with your Chrome version, extension version and the steps you took. Leave out passwords, client details and invoices.</p>
        <h2 className="text-2xl font-bold">How do I save a backup?</h2>
        <p>Open the full dashboard, go to Settings and choose Export All Data (JSON). Keep this file private. Removing the extension can erase local records. Update in place and export before switching devices.</p>
        <h2 className="text-2xl font-bold">How do I find work to invoice?</h2>
        <p>In the 2.6 series, open Time Logs → Unbilled Work. Check the date the session started and the client you selected. Review older entries against past invoices before billing them. Use Print / Save as PDF to keep a copy.</p>
        <h2 className="text-2xl font-bold">What if sync fails?</h2>
        <p>Check your version at chrome://extensions. Version 2.6.0 pauses sync after billing changes. In 2.6.1, use the same account and version on each device. Open Settings and choose Sync Now before finalizing. A linked profile needs a connection to check invoice claims. Keep working offline by saving a draft.</p>
        <p>If a conflict persists, export both copies and contact support. Check the invoice list before retrying a payment or invoice action. Never uninstall to fix a sync error.</p>
        <p>Check the Chrome Web Store for the version currently available. Some instructions cover upcoming releases.</p>
        <Link href="/privacy-policy" className="underline">Privacy and deletion requests</Link>
    </main>;
}
