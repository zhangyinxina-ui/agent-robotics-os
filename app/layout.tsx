import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Agent Robotics OS — Task Infrastructure for Deployable Robots",
    description:
      "A task-level robot runtime connecting natural-language requests, robot skills, safety gates, episode logs and replay evaluation.",
    keywords: [
      "Agent Robotics OS",
      "robot runtime",
      "agentic robotics",
      "Unitree Go2",
      "Unitree G1",
      "robot evaluation",
    ],
    authors: [{ name: "Yixin Zhang", url: "https://g.dev/updatezhang" }],
    openGraph: {
      type: "website",
      title: "Agent Robotics OS",
      description: "Turn robot demos into assignable, auditable deployments.",
      images: [
        {
          url: "/og.png",
          width: 1731,
          height: 909,
          alt: "Agent Robotics OS — task infrastructure for deployable robots",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Agent Robotics OS",
      description: "Task infrastructure for real robot delivery.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
