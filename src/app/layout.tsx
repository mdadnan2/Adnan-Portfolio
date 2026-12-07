import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/portfolio";
import { ThemeSwitcher } from "@/components/theme-switcher";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://www.mdadnan.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Mohammad Adnan — Full-Stack Developer",
    template: "%s | Mohammad Adnan",
  },
  description:
    "Full-Stack Developer specializing in Node.js, React, Next.js, backend engineering, AI/GenAI, PostgreSQL, and AWS.",
  keywords: [
    "Mohammad Adnan",
    "Full-Stack Developer",
    "Full Stack Engineer",
    "Backend Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "NestJS Developer",
    "React Developer",
    "Next.js Developer",
    "PostgreSQL",
    "AI Integration",
    "RAG",
    "pgvector",
    "Google Gemini",
    "AWS",
    "Docker",
    "Cloud Deployment",
    "Portfolio",
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  applicationName: "Mohammad Adnan Portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Mohammad Adnan Portfolio",
    title: "Mohammad Adnan — Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Node.js, React, Next.js, backend engineering, AI/GenAI, PostgreSQL, and AWS.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Adnan — Full-Stack Developer",
    description:
      "Full-Stack Developer building scalable applications with robust backend architecture, AI integration, and cloud deployment.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#151614" },
    { media: "(prefers-color-scheme: light)", color: "#F5F4EF" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: personalInfo.name,
    jobTitle: personalInfo.title,
    description:
      "Full-Stack Developer with 3+ years of experience building scalable applications with robust backend architecture, AI integration, and cloud deployment.",
    url: siteUrl,
    email: personalInfo.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "India",
    },
    sameAs: [personalInfo.social.github, personalInfo.social.linkedin],
    knowsAbout: [
      "Full-Stack Development",
      "Node.js",
      "TypeScript",
      "React",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "AI Integration",
      "Retrieval-Augmented Generation",
      "pgvector",
      "Google Gemini",
      "AWS",
      "Docker",
      "CI/CD",
    ],
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    mainEntity: { "@id": `${siteUrl}/#person` },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Mohammad Adnan Portfolio",
    url: siteUrl,
    description:
      "Portfolio of Mohammad Adnan, a Full-Stack Developer building scalable applications with backend depth, AI integration, and cloud deployment.",
    publisher: { "@id": `${siteUrl}/#person` },
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k="adnan-portfolio-theme",m=localStorage.getItem(k),mode=m==="light"||m==="system"?m:"dark",dark=mode==="system"?matchMedia("(prefers-color-scheme: dark)").matches:mode==="dark",r=document.documentElement;r.classList.toggle("dark",dark);r.classList.toggle("light",!dark);r.dataset.theme=mode}catch(e){document.documentElement.classList.add("dark")}})();`,
          }}
        />
      </head>
      <body className={`${dmSerif.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>

        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
        />

        {children}
      </body>
    </html>
  );
}
