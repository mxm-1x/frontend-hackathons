import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://frontier-bridge.ai"),
  title: "Frontier Bridge | AI Data Automation Platform",
  description:
    "Frontier Bridge turns fragile data work into governed AI automations with auditable runs, live controls, and regional pricing.",
  keywords: [
    "AI automation",
    "data operations",
    "workflow automation",
    "pricing matrix",
    "SaaS platform"
  ],
  openGraph: {
    title: "Frontier Bridge | AI Data Automation Platform",
    description:
      "A premium AI automation platform landing page built for speed, semantic SEO, and isolated state.",
    type: "website",
    url: "https://frontier-bridge.ai",
    siteName: "Frontier Bridge"
  },
  twitter: {
    card: "summary_large_image",
    title: "Frontier Bridge | AI Data Automation Platform",
    description:
      "Governed AI automations for operations teams that need speed without losing audit control."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
