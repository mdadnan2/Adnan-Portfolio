import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/portfolio";
import { ThemeSwitcher } from "@/components/theme-switcher";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = "https://www.mdadnan.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Mohammad Adnan – Backend-focused Full-Stack Developer in Pune",
    template: "%s | Mohammad Adnan",
  },
  description:
    "Mohammad Adnan is a backend-focused Full-Stack Developer in Pune, India, with 3+ years of experience building Node.js and TypeScript APIs and products with NestJS, React, Next.js, MongoDB, PostgreSQL, and GenAI.",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Mohammad Adnan Portfolio",
    title: "Mohammad Adnan – Backend-focused Full-Stack Developer in Pune",
    description:
      "Mohammad Adnan is a backend-focused Full-Stack Developer in Pune, India, with 3+ years of experience building Node.js and TypeScript APIs and products with NestJS, React, Next.js, MongoDB, PostgreSQL, and GenAI.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohammad Adnan — Full-Stack Developer, 3+ years in engineering, Pune, India.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Adnan – Backend-focused Full-Stack Developer in Pune",
    description:
      "Mohammad Adnan is a backend-focused Full-Stack Developer in Pune, India, with 3+ years of experience building Node.js and TypeScript APIs and products with NestJS, React, Next.js, MongoDB, PostgreSQL, and GenAI.",
    images: [
      {
        url: "/og-image.png",
        alt: "Mohammad Adnan — Full-Stack Developer, 3+ years in engineering, Pune, India.",
      },
    ],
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
      "Backend-focused Full-Stack Developer in Pune, India, with 3+ years of engineering experience building Node.js and TypeScript APIs, full-stack products, and practical GenAI workflows.",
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
      "Backend Development",
      "Full-Stack Development",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "NestJS",
      "Express.js",
      "Hono.js",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Mongoose",
      "Python",
      "FastAPI",
      "REST API Development",
      "AI Integration",
      "Retrieval-Augmented Generation",
      "AWS",
      "Docker",
    ],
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
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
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

        {children}
      </body>
    </html>
  );
}
