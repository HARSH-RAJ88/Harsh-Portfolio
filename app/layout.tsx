import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { siteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

const themeScript = `
(function () {
  try {
    var key = 'harsh-portfolio-theme';
    var root = document.documentElement;
    var stored = localStorage.getItem(key);
    var isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Harsh Raj | AI and Backend Portfolio",
  description:
    "Portfolio of Harsh Raj, a final-year IIIT Guwahati student building AI workflows, FastAPI backends, and applied product projects.",
  keywords: [
    "Harsh Raj",
    "AI Engineer",
    "Backend Developer",
    "Applied AI Engineer",
    "FastAPI",
    "LangChain",
    "RAG",
    "Portfolio"
  ],
  openGraph: {
    title: "Harsh Raj | AI and Backend Portfolio",
    description:
      "Portfolio featuring AI Samajh, Healthcare AI, Smart Retail, and backend internship work at PayZoll.",
    type: "website",
    url: siteUrl,
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Harsh Raj Portfolio" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Raj | AI and Backend Portfolio",
    description: "AI workflows, backend projects, and internship work",
    images: ["/og-image.svg"]
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={cn(bodyFont.variable, headingFont.variable, "bg-background text-foreground antialiased")}>
        <ThemeProvider>
          {children}
          <div className="grain-overlay" />
        </ThemeProvider>
      </body>
    </html>
  );
}
