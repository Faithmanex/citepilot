import type { Metadata } from "next";
import { AuthProvider } from "@/lib/auth/AuthContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://citepilot.formatlyapp.com"),
  title: "CitePilot \u2014 Academic Citation & Reference List Audit",
  description:
    "Check your citations before you submit. CitePilot audits your in-text citations and reference list against Crossref metadata \u2014 so you can submit your research with complete confidence.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/brand/icon-mark.svg", apple: "/brand/icon-app.svg" },
  openGraph: {
    url: "/",
    siteName: "CitePilot",
    locale: "en_US",
    type: "website",
    title: "CitePilot \u2014 Academic Citation & Reference List Audit",
    description: "Check your citations before you submit. Audit manuscript citations and reference entries against Crossref metadata.",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "CitePilot Social Preview", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CitePilot \u2014 Academic Citation Audit",
    description: "Check your citations before you submit. Audited against Crossref metadata.",
    images: ["/brand/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "CitePilot",
      url: "https://citepilot.formatlyapp.com",
      description: "Check your citations before you submit. Audited against Crossref metadata.",
    },
    {
      "@type": "SoftwareApplication",
      name: "CitePilot",
      url: "https://citepilot.formatlyapp.com",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description: "AI-powered academic citation consistency checker with Crossref validation and hallucinated-reference detection.",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="bg-paper text-ink" suppressHydrationWarning>
        <noscript>
          <div style={{ padding: "20px", textAlign: "center", background: "#FAF6EC", color: "#221D16" }}>
            CitePilot requires JavaScript to perform automated academic citation audits. Please enable JavaScript in your browser to continue.
          </div>
        </noscript>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
