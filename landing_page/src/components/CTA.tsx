export const storeUrl = "https://chromewebstore.google.com/detail/focusbill-time-tracking-i/glplibjdioejcpplfcighonmllnmhall";

export default function CTA() {
    return (
        <a className="btn-primary inline-block px-6 py-4 rounded-xl font-semibold" href={storeUrl}>
            View FocusBill in the Chrome Web Store
        </a>
    );
}
