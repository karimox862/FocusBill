import Navbar from "@/components/Navbar";
import Link from "next/link";

export const metadata = {
    title: "FocusBill privacy policy | Chrome extension and website",
    description: "What FocusBill stores on your device, what optional Supabase sync transfers, and how to request access or deletion.",
    alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
    return <main className="max-w-3xl mx-auto px-6 py-32 text-lg leading-relaxed space-y-6">
        <Navbar />
        <Link href="/" className="text-emerald-300">← FocusBill</Link>
        <h1 className="text-5xl font-bold">Privacy policy</h1>
        <p>Updated 14 December 2026. This policy covers the FocusBill Chrome extension and www.focusbill.me.</p>
        <h2 className="font-bold text-2xl">Using FocusBill on your device</h2>
        <p>FocusBill stores work sessions, dates, durations, clients, projects, notes, rates, invoices, expenses, payment status, settings and selected blocked domains in your Chrome profile. You can use the timer and local billing without creating an account. Alarms support timing and sync checks. Notifications let you know when sessions end.</p>
        <p>When site blocking is active, the extension compares the hostname of changing tab URLs with your chosen list locally. Matching tabs go to a packaged focus page. FocusBill does not upload visited URLs or collect page contents, browsing history, clicks or keystrokes for analytics. Your chosen block list is a setting that can sync.</p>
        <h2 className="font-bold text-2xl">Optional accounts and cloud sync</h2>
        <p>Signing up or signing in sends your email and password to Supabase Authentication over HTTPS. Chrome storage holds session tokens to keep you signed in. Legacy versions can also transmit your display name, plan and extension version.</p>
        <p>Signing in enables sync. Supabase processes client names, contact information, company details, projects, task descriptions, session activity, invoices, hourly rates, amounts, tax, payment status, expenses, notes, configured payment links, settings and blocked domains so your records are available across devices. Only enter information you are authorised to share. Do not enter passwords or card numbers in notes.</p>
        <p>Version 2.6.0 pauses cloud sync after billing activity. Starting with 2.6.1, linked profiles check invoice claims online to prevent duplicate billing. Turning off automatic sync stops background updates. Manual sync and invoice finalization still contact the service. Sign out to stop account sync. Local data remains and linked profiles require sign-in to finalize.</p>
        <h2 className="font-bold text-2xl">Website and providers</h2>
        <p>With your permission, this website uses Google Analytics cookies to measure visits, traffic sources, calculator use, PDF creation, timer starts and completions, and clicks to the Chrome Web Store. Google receives device and network information, page addresses and usage events. We disable advertising features and set analytics cookies for up to 90 days. We do not send calculator amounts or extension records to Analytics. Your choice stays in browser storage. Use Analytics settings on any page to withdraw permission for future visits. <a className="underline" href="https://policies.google.com/technologies/partner-sites">How Google processes site data</a></p>
        <p>The invoice generator, calculators and web timer run locally. Invoice details and amounts stay in your browser unless you print, download or share them. Vercel hosts this website, Google Fonts supplies website fonts and Supabase provides account services. These providers may process IP addresses and request details to deliver and protect their services. If you previously joined our waitlist, we may hold the contact details you supplied for product updates.</p>
        <p>We use extension data for the features described here, support and service security. We do not sell it, use it for advertising, determine creditworthiness or make lending decisions. We share it only with providers needed to operate these features or as required by law. Use of information from Chrome APIs follows the <a className="underline" href="https://developer.chrome.com/docs/webstore/program-policies/limited-use">Chrome Web Store Limited Use policy</a>.</p>
        <h2 className="font-bold text-2xl">Retention, access and deletion</h2>
        <p>Local records remain until removed or cleared. Export a private backup before removing the extension. Signing out or uninstalling does not delete server records. We retain synced records while needed for your account, including finalized invoice history and any earlier cloud copies. We may retain records where required by law or temporarily in backups.</p>
        <p>For access, correction, deletion of cloud or waitlist data, or questions, email <a className="underline" href="mailto:aslkarim6@gmail.com">aslkarim6@gmail.com</a> from the address associated with your account. We may verify ownership. Never email a password or session token.</p>
        <Link className="underline" href="/support">FocusBill support</Link>
    </main>;
}
