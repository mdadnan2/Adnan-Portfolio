import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { SmoothScrollProvider } from "@/components/ui/smooth-scroll-provider";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mdadnan.site"),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Mohammad Adnan | Backend Engineer | Node.js & TypeScript",
    template: "%s | Mohammad Adnan",
  },
  description: "Mohammad Adnan is a Backend Engineer from Pune with 3+ years of professional experience building scalable REST APIs, microservices, and cloud-native systems using Node.js, TypeScript, NestJS, PostgreSQL, MongoDB, Docker, and AWS.",
  keywords: [
    "Mohammad Adnan",
    "Backend Engineer",
    "Backend Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "NestJS Developer",
    "REST API Developer",
    "Microservices",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "AWS",
    "System Design",
    "Backend Development",
    "Pune Backend Engineer",
  ],
  authors: [{ name: "Mohammad Adnan" }],
  creator: "Mohammad Adnan",
  applicationName: "Mohammad Adnan Portfolio",
  alternates: {
    canonical: "https://www.mdadnan.site/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.mdadnan.site/",
    title: "Mohammad Adnan | Backend Engineer | Node.js & TypeScript",
    description: "Backend Engineer with 3+ years of experience building scalable REST APIs, microservices, and cloud-native systems using Node.js, TypeScript, NestJS, PostgreSQL, MongoDB, Docker, and AWS.",
    siteName: "Mohammad Adnan Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Mohammad Adnan - Backend Engineer from Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Adnan | Backend Engineer",
    description: "Backend Engineer with 3+ years of experience building scalable REST APIs and cloud-native systems using Node.js, TypeScript, NestJS, PostgreSQL, MongoDB, Docker, and AWS.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.mdadnan.site/#person",
    name: "Mohammad Adnan",
    jobTitle: "Backend Engineer",
    description: "Backend Engineer with 3+ years of professional experience building scalable REST APIs, microservices, and cloud-native systems using Node.js, TypeScript, NestJS, PostgreSQL, MongoDB, Docker, and AWS.",
    url: "https://www.mdadnan.site/",
    image: "https://www.mdadnan.site/og-image.svg",
    sameAs: [
      "https://github.com/mdadnan2",
      "https://www.linkedin.com/in/mohammadadnan01/",
    ],
    email: "adnanmd2410@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "India",
    },
    knowsAbout: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Express.js",
      "Hono.js",
      "REST APIs",
      "Microservices",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "AWS",
      "System Design",
      "Backend Architecture",
      "JWT Authentication",
      "Firebase Authentication",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.mdadnan.site/#website",
    name: "Mohammad Adnan Portfolio",
    url: "https://www.mdadnan.site/",
    description: "Portfolio of Mohammad Adnan, a Backend Engineer with 3+ years of experience building scalable systems and APIs.",
    publisher: {
      "@id": "https://www.mdadnan.site/#person",
    },
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: "https://www.mdadnan.site/",
    mainEntity: {
      "@id": "https://www.mdadnan.site/#person",
    },
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <SmoothScrollProvider />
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
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
