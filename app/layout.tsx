import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John David Jeevaraj | Full-Stack Developer & Product Builder",
  description:
    "The portfolio of John David Jeevaraj — full-stack developer, entrepreneur and Information Technology graduate building web applications, e-commerce platforms and digital products.",
  applicationName: "John David Jeevaraj Portfolio",
  keywords: [
    "John David Jeevaraj",
    "Full Stack Developer",
    "Product Builder",
    "Entrepreneur",
    "Frontend Developer",
    "Backend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Flutter",
    "Dart",
    "Hosur",
    "Tamil Nadu",
  ],
  authors: [{ name: "John David Jeevaraj" }],
  creator: "John David Jeevaraj",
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
  openGraph: {
    type: "website",
    title: "John David Jeevaraj | Full-Stack Developer & Product Builder",
    description:
      "Explore selected software projects, technical skills and digital products built by John David Jeevaraj.",
    siteName: "John David Jeevaraj Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: "John David Jeevaraj | Full-Stack Developer & Product Builder",
    description:
      "Software projects, technical skills and digital products by John David Jeevaraj.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
